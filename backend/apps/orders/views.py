import hashlib
import hmac
import json
from decimal import Decimal
from django.conf import settings
from django.db.models import Q
from django.utils import timezone
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.permissions import IsAdminRole
from .models import Order, OrderTrackingEvent, Coupon, AbandonedCart, NewsletterSubscriber
from .serializers import (
    OrderSerializer,
    CouponSerializer,
    AbandonedCartSerializer,
    NewsletterSubscriberSerializer,
)


class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer

    def get_permissions(self):
        if self.action in ("create", "track"):
            return [AllowAny()]
        if self.action in ("list", "retrieve"):
            return [IsAuthenticated()]
        return [IsAdminRole()]

    def get_queryset(self):
        user = self.request.user
        qs = Order.objects.prefetch_related("items", "tracking_events").all()
        if user.is_authenticated and (getattr(user, "role", "USER") == "ADMIN" or user.is_staff):
            return qs
        if user.is_authenticated:
            q = Q(user=user)
            if user.phone:
                q |= Q(customer_phone=user.phone)
            if user.email:
                q |= Q(customer_email__iexact=user.email)
            return qs.filter(q).distinct()
        return qs.none()

    @action(detail=False, methods=["get"], permission_classes=[AllowAny])
    def track(self, request):
        order_id = (request.query_params.get("orderId") or "").strip().replace("#", "")
        if not order_id:
            return Response({"error": "orderId is required."}, status=status.HTTP_400_BAD_REQUEST)
        order = Order.objects.prefetch_related("items", "tracking_events").filter(
            Q(display_id__iexact=order_id)
            | Q(display_id__iexact=f"BA-{order_id}")
            | Q(delhivery_waybill__iexact=order_id)
        ).first()
        if not order:
            try:
                order = Order.objects.prefetch_related("items", "tracking_events").filter(pk=order_id).first()
            except Exception:
                order = None
        if not order:
            return Response({"error": "Order not found."}, status=status.HTTP_404_NOT_FOUND)
        return Response(OrderSerializer(order).data)


class CustomerOrdersView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        phone = (request.query_params.get("phone") or "").strip()
        email = (request.query_params.get("email") or "").strip()
        if request.user.is_authenticated:
            q = Q(user=request.user)
            if request.user.phone:
                q |= Q(customer_phone=request.user.phone)
            if request.user.email:
                q |= Q(customer_email__iexact=request.user.email)
            orders = Order.objects.prefetch_related("items", "tracking_events").filter(q).distinct()
        elif phone or email:
            q = Q()
            if phone:
                q |= Q(customer_phone__endswith=phone[-10:])
            if email:
                q |= Q(customer_email__iexact=email)
            orders = Order.objects.prefetch_related("items", "tracking_events").filter(q).distinct()
        else:
            return Response({"orders": []})
        return Response({"orders": OrderSerializer(orders, many=True).data})


class CreateRazorpayOrderView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        amount_inr = float(request.data.get("amount", 0))
        receipt = str(request.data.get("receipt", f"rcpt_{int(timezone.now().timestamp())}"))
        if amount_inr <= 0:
            return Response({"error": "Amount must be greater than 0."}, status=status.HTTP_400_BAD_REQUEST)

        amount_paise = int(round(amount_inr * 100))
        key_id = settings.RAZORPAY_KEY_ID
        key_secret = settings.RAZORPAY_KEY_SECRET

        if key_id and key_secret:
            try:
                import razorpay
                client = razorpay.Client(auth=(key_id, key_secret))
                rp_order = client.order.create({
                    "amount": amount_paise,
                    "currency": "INR",
                    "receipt": receipt,
                    "payment_capture": 1,
                })
                return Response({"success": True, "order": rp_order, "keyId": key_id})
            except Exception as exc:
                return Response({"error": str(exc)}, status=status.HTTP_502_BAD_GATEWAY)

        return Response(
            {
                "error": "Razorpay credentials are not configured on the server.",
                "configured": False,
            },
            status=status.HTTP_503_SERVICE_UNAVAILABLE,
        )


class VerifyRazorpayPaymentView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        rp_order_id = request.data.get("razorpay_order_id", "")
        rp_payment_id = request.data.get("razorpay_payment_id", "")
        rp_signature = request.data.get("razorpay_signature", "")
        order_db_id = request.data.get("orderId")

        if not (rp_order_id and rp_payment_id and rp_signature):
            return Response({"error": "Missing Razorpay verification fields."}, status=status.HTTP_400_BAD_REQUEST)

        secret = settings.RAZORPAY_KEY_SECRET
        if not secret:
            return Response({"error": "RAZORPAY_KEY_SECRET not configured."}, status=status.HTTP_503_SERVICE_UNAVAILABLE)

        expected = hmac.new(
            secret.encode("utf-8"),
            f"{rp_order_id}|{rp_payment_id}".encode("utf-8"),
            hashlib.sha256,
        ).hexdigest()

        if not hmac.compare_digest(expected, rp_signature):
            return Response({"verified": False, "error": "Invalid payment signature."}, status=status.HTTP_400_BAD_REQUEST)

        if order_db_id:
            order = Order.objects.filter(pk=order_db_id).first()
            if order:
                order.razorpay_order_id = rp_order_id
                order.razorpay_payment_id = rp_payment_id
                order.razorpay_signature = rp_signature
                order.payment_status = "PAID"
                order.status = "Paid"
                order.save()
                OrderTrackingEvent.objects.create(
                    order=order,
                    status="Paid",
                    location="Online Payment",
                    instructions=f"Razorpay payment verified ({rp_payment_id}).",
                )

        return Response({"verified": True, "razorpay_payment_id": rp_payment_id})


class RazorpayWebhookView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        sig = request.headers.get("X-Razorpay-Signature", "")
        secret = settings.RAZORPAY_WEBHOOK_SECRET
        if secret and sig:
            expected = hmac.new(secret.encode("utf-8"), request.body, hashlib.sha256).hexdigest()
            if not hmac.compare_digest(expected, sig):
                return Response({"error": "Invalid webhook signature."}, status=status.HTTP_400_BAD_REQUEST)

        payload = json.loads(request.body.decode("utf-8") or "{}")
        event = payload.get("event", "")
        if event == "payment.captured":
            entity = payload.get("payload", {}).get("payment", {}).get("entity", {})
            rp_order_id = entity.get("order_id")
            rp_payment_id = entity.get("id")
            if rp_order_id:
                order = Order.objects.filter(razorpay_order_id=rp_order_id).first()
                if order and order.payment_status != "PAID":
                    order.payment_status = "PAID"
                    order.status = "Paid"
                    order.razorpay_payment_id = rp_payment_id
                    order.save()
        return Response({"received": True})


class ValidateCouponView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        code = (request.data.get("code") or "").strip().upper()
        subtotal = Decimal(str(request.data.get("subtotal") or "0"))
        if not code:
            return Response({"valid": False, "error": "Coupon code is required."}, status=status.HTTP_400_BAD_REQUEST)

        now = timezone.now()
        coupon = Coupon.objects.filter(code__iexact=code, is_active=True, valid_from__lte=now).first()
        if not coupon:
            return Response({"valid": False, "error": "Invalid or inactive coupon code."}, status=status.HTTP_404_NOT_FOUND)
        if coupon.valid_until and coupon.valid_until < now:
            return Response({"valid": False, "error": "This coupon has expired."}, status=status.HTTP_400_BAD_REQUEST)
        if coupon.usage_limit is not None and coupon.times_used >= coupon.usage_limit:
            return Response({"valid": False, "error": "Coupon usage limit reached."}, status=status.HTTP_400_BAD_REQUEST)
        if subtotal < coupon.min_order_amount:
            return Response(
                {"valid": False, "error": f"Minimum order amount is ₹{coupon.min_order_amount}."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if coupon.discount_type == "PERCENT":
            discount = (subtotal * coupon.discount_value) / Decimal("100")
            if coupon.max_discount:
                discount = min(discount, coupon.max_discount)
        else:
            discount = min(coupon.discount_value, subtotal)

        return Response({
            "valid": True,
            "code": coupon.code,
            "discountAmount": float(round(discount, 2)),
        })


class CouponViewSet(viewsets.ModelViewSet):
    queryset = Coupon.objects.all().order_by("-created_at")
    serializer_class = CouponSerializer
    permission_classes = [IsAdminRole]


class AbandonedCartView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = AbandonedCartSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"success": True}, status=status.HTTP_201_CREATED)


class NewsletterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = (request.data.get("email") or "").strip().lower()
        name = (request.data.get("name") or "").strip()
        if not email:
            return Response({"error": "Email is required."}, status=status.HTTP_400_BAD_REQUEST)
        sub, created = NewsletterSubscriber.objects.get_or_create(
            email=email,
            defaults={"name": name, "is_active": True},
        )
        if not created and not sub.is_active:
            sub.is_active = True
            sub.save(update_fields=["is_active"])
        return Response({"success": True, "subscribed": True})
