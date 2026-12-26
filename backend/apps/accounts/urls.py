from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RegisterView, LoginView, LogoutView, MeView, SendOTPView, VerifyOTPView, UserAddressViewSet

router = DefaultRouter()
router.register("addresses", UserAddressViewSet, basename="user-address")

urlpatterns = [
    path("register/", RegisterView.as_view(), name="auth-register"),
    path("login/", LoginView.as_view(), name="auth-login"),
    path("logout/", LogoutView.as_view(), name="auth-logout"),
    path("me/", MeView.as_view(), name="auth-me"),
    path("otp/send/", SendOTPView.as_view(), name="auth-otp-send"),
    path("otp/verify/", VerifyOTPView.as_view(), name="auth-otp-verify"),
    path("", include(router.urls)),
]
