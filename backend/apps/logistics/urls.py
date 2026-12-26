from django.urls import path
from .views import (
    ServiceabilityView,
    RateCalculatorView,
    CreateShipmentView,
    TrackShipmentView,
    DelhiveryWebhookView,
)

urlpatterns = [
    path("serviceability/", ServiceabilityView.as_view(), name="delhivery-serviceability"),
    path("rate/", RateCalculatorView.as_view(), name="delhivery-rate"),
    path("order/", CreateShipmentView.as_view(), name="delhivery-order"),
    path("track/", TrackShipmentView.as_view(), name="delhivery-track"),
    path("webhook/", DelhiveryWebhookView.as_view(), name="delhivery-webhook"),
]
