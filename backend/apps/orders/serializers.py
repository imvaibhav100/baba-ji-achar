from rest_framework import serializers
from .models import Order, OrderItem, OrderTrackingEvent, Coupon, AbandonedCart, NewsletterSubscriber


class OrderItemSerializer(serializers.ModelSerializer):
    productId = serializers.CharField(source="product_id")
    variantId = serializers.CharField(source="variant_id")
    productName = serializers.CharField(source="product_name")
    price = serializers.FloatField()
    mrp = serializers.FloatField(required=False, allow_null=True)
    isPremiumPackaging = serializers.BooleanField(source="is_premium_packaging", required=False, default=False)
    packagingFee = serializers.FloatField(source="packaging_fee", required=False, default=0)

    class Meta:
        model = OrderItem
        fields = [
            "productId",
            "variantId",
            "productName",
            "size",
            "quantity",
            "price",
            "mrp",
            "image",
            "isPremiumPackaging",
            "packagingFee",
        ]


class OrderTrackingEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderTrackingEvent
        fields = ["id", "status", "location", "instructions", "timestamp"]


class OrderSerializer(serializers.ModelSerializer):
    displayId = serializers.CharField(source="display_id", read_only=True)
    date = serializers.DateTimeField(source="created_at", read_only=True)
    items = OrderItemSerializer(many=True)
    totalAmount = serializers.FloatField(source="total_amount")
    itemsSubtotal = serializers.FloatField(source="items_subtotal", required=False)
    deliveryFee = serializers.FloatField(source="delivery_fee", required=False)
    packagingFee = serializers.FloatField(source="packaging_fee", required=False)
    discountAmount = serializers.FloatField(source="discount_amount", required=False)
    customerDetails = serializers.JSONField(source="customer_details")
    paymentMethod = serializers.CharField(source="payment_method")
    paymentStatus = serializers.CharField(source="payment_status", required=False)
    paymentDetails = serializers.JSONField(source="payment_details", required=False)
    utrNumber = serializers.CharField(source="utr_number", required=False, allow_blank=True)
    razorpayOrderId = serializers.CharField(source="razorpay_order_id", required=False, allow_null=True)
    razorpayPaymentId = serializers.CharField(source="razorpay_payment_id", required=False, allow_null=True)
    marketingConsent = serializers.JSONField(source="marketing_consent", required=False)
    awbNumber = serializers.CharField(source="delhivery_waybill", required=False, allow_null=True)
    delhivery_waybill = serializers.CharField(required=False, allow_null=True)
    delhivery_status = serializers.CharField(required=False, allow_null=True)
    delhivery_edd = serializers.CharField(required=False, allow_null=True)
    trackingEvents = OrderTrackingEventSerializer(source="tracking_events", many=True, read_only=True)
    customNote = serializers.CharField(source="custom_note", required=False, allow_blank=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "displayId",
            "date",
            "status",
            "items",
            "totalAmount",
            "itemsSubtotal",
            "deliveryFee",
            "packagingFee",
            "discountAmount",
            "coupon_code",
            "customerDetails",
            "paymentMethod",
            "paymentStatus",
            "paymentDetails",
            "utrNumber",
            "razorpayOrderId",
            "razorpayPaymentId",
            "marketingConsent",
            "shipping_provider",
            "awbNumber",
            "delhivery_waybill",
            "delhivery_status",
            "delhivery_edd",
            "trackingEvents",
            "customNote",
            "updated_at",
        ]

    def create(self, validated_data):
        items_data = validated_data.pop("items", [])
        customer = validated_data.get("customer_details") or {}
        validated_data["customer_phone"] = str(customer.get("phone") or "").strip()
        validated_data["customer_email"] = str(customer.get("email") or "").strip()

        request = self.context.get("request")
        if request and request.user.is_authenticated:
            validated_data["user"] = request.user

        order = Order.objects.create(**validated_data)
        for item in items_data:
            OrderItem.objects.create(order=order, **item)

        OrderTrackingEvent.objects.create(
            order=order,
            status=order.status,
            location="Prayagraj, UP",
            instructions="Order received by Bhojnamrit Foods (Babaji Achar).",
        )
        return order


class CouponSerializer(serializers.ModelSerializer):
    class Meta:
        model = Coupon
        fields = "__all__"


class AbandonedCartSerializer(serializers.ModelSerializer):
    class Meta:
        model = AbandonedCart
        fields = "__all__"


class NewsletterSubscriberSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsletterSubscriber
        fields = ["id", "email", "name", "is_active", "subscribed_at"]
        read_only_fields = ["id", "subscribed_at"]
