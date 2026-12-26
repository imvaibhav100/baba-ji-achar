from rest_framework import serializers
from .models import User, UserAddress


class UserAddressSerializer(serializers.ModelSerializer):
    isDefault = serializers.BooleanField(source="is_default", required=False, default=False)

    class Meta:
        model = UserAddress
        fields = ["id", "name", "house", "area", "city", "state", "pincode", "isDefault"]


class UserSerializer(serializers.ModelSerializer):
    savedAddresses = UserAddressSerializer(source="saved_addresses", many=True, read_only=True)
    marketingConsent = serializers.JSONField(source="marketing_consent", required=False)
    orderCount = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "name",
            "role",
            "phone",
            "email",
            "gender",
            "savedAddresses",
            "orderCount",
            "marketingConsent",
        ]
        read_only_fields = ["id", "role"]

    def get_orderCount(self, obj):
        return obj.orders.count() if hasattr(obj, "orders") else 0


class RegisterSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150)
    email = serializers.EmailField(required=False, allow_blank=True)
    phone = serializers.CharField(max_length=20, required=False, allow_blank=True)
    password = serializers.CharField(write_only=True, min_length=6)

    def validate(self, attrs):
        email = (attrs.get("email") or "").strip() or None
        phone = (attrs.get("phone") or "").strip() or None
        if not email and not phone:
            raise serializers.ValidationError("Provide either an email address or phone number.")
        if email and User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        if phone and User.objects.filter(phone=phone).exists():
            raise serializers.ValidationError("A user with this phone number already exists.")
        attrs["email"] = email
        attrs["phone"] = phone
        return attrs
