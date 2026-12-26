from django.utils import timezone
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.permissions import IsAdminRole
from apps.orders.models import Order, OrderTrackingEvent
from .services import DelhiveryClient


class ServiceabilityView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        pincode = (request.query_params.get("pincode") or "").strip()
        if not pincode or len(pincode) != 6:
            return Response({"is_serviceable": False, "error": "Valid 6-digit pincode required."}, status=status.HTTP_400_BAD_REQUEST)
        return Response(DelhiveryClient().check_serviceability(pincode))


class RateCalculatorView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        pincode = (request.query_params.get("pincode") or "").strip()
        weight = int(request.query_params.get("weight", 500))
        is_cod = request.query_params.get("cod", "false").lower() == "true"
        if not pincode:
            return Response({"error": "pincode is required."}, status=status.HTTP_400_BAD_REQUEST)
        return Response(DelhiveryClient().calculate_rate(pincode, weight, is_cod))


class CreateShipmentView(APIView):
    permission_classes = [IsAdminRole]

    def post(self, request):
        order_id = request.data.get("orderId")
        order = Order.objects.filter(pk=order_id).first()
        if not order:
            return Response({"error": "Order not found."}, status=status.HTTP_404_NOT_FOUND)
        res = DelhiveryClient().create_shipment(order)
        packages = res.get("packages") or []
        if packages and packages[0].get("waybill"):
            order.shipping_provider = "delhivery"
            order.delhivery_waybill = packages[0]["waybill"]
            order.delhivery_status = packages[0].get("status", "Manifested")
            order.delhivery_last_sync = timezone.now()
            order.status = "Shipped"
            order.save()
            OrderTrackingEvent.objects.create(
                order=order,
                status="Shipped",
                location="Prayagraj Hub",
                instructions=f"Waybill assigned: {order.delhivery_waybill}",
            )
        return Response(res)


class TrackShipmentView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        waybill = (request.query_params.get("waybill") or "").strip()
        if not waybill:
            return Response({"error": "waybill is required."}, status=status.HTTP_400_BAD_REQUEST)
        return Response(DelhiveryClient().track_waybill(waybill))


class DelhiveryWebhookView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        shipment = request.data.get("Shipment") or request.data
        waybill = shipment.get("AWB") or shipment.get("waybill")
        status_obj = shipment.get("Status") or {}
        status_text = status_obj.get("Status") or shipment.get("status") or ""
        location = status_obj.get("StatusLocation") or ""

        if waybill:
            order = Order.objects.filter(delhivery_waybill=waybill).first()
            if order:
                order.delhivery_status = status_text
                order.delhivery_last_sync = timezone.now()
                if "delivered" in status_text.lower():
                    order.status = "Delivered"
                elif "transit" in status_text.lower() or "dispatched" in status_text.lower():
                    order.status = "In_Transit"
                order.save()
                OrderTrackingEvent.objects.create(
                    order=order,
                    status=status_text or order.status,
                    location=location,
                    instructions=status_obj.get("Instructions", ""),
                )
        return Response({"received": True})
