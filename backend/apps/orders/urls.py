from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    OrderViewSet,
    CustomerOrdersView,
    CreateRazorpayOrderView,
    VerifyRazorpayPaymentView,
    RazorpayWebhookView,
    ValidateCouponView,
    CouponViewSet,
    AbandonedCartView,
    NewsletterView,
)

router = DefaultRouter()
router.register("orders", OrderViewSet, basename="order")
router.register("coupons", CouponViewSet, basename="coupon")

urlpatterns = [
    path("coupons/validate/", ValidateCouponView.as_view(), name="validate-coupon"),
    path("", include(router.urls)),
    path("customer-orders/", CustomerOrdersView.as_view(), name="customer-orders"),
    path("create-order/", CreateRazorpayOrderView.as_view(), name="create-razorpay-order"),
    path("verify-payment/", VerifyRazorpayPaymentView.as_view(), name="verify-razorpay-payment"),
    path("razorpay-webhook/", RazorpayWebhookView.as_view(), name="razorpay-webhook"),
    path("abandoned-cart/", AbandonedCartView.as_view(), name="abandoned-cart"),
    path("newsletter/", NewsletterView.as_view(), name="newsletter"),
]
