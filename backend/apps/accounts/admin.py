from django.contrib import admin
from .models import User, UserAddress, OTPVerification


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ("email", "phone", "name", "role", "is_active", "created_at")
    search_fields = ("email", "phone", "name")
    list_filter = ("role", "is_active")


@admin.register(UserAddress)
class UserAddressAdmin(admin.ModelAdmin):
    list_display = ("user", "name", "city", "state", "pincode", "is_default")
    search_fields = ("city", "pincode", "user__email", "user__phone")


@admin.register(OTPVerification)
class OTPVerificationAdmin(admin.ModelAdmin):
    list_display = ("phone", "otp_code", "is_verified", "expires_at", "created_at")
