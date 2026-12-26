import random
from datetime import timedelta
from django.contrib.auth import authenticate
from django.utils import timezone
from rest_framework import status, viewsets
from rest_framework.authtoken.models import Token
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import User, UserAddress, OTPVerification
from .serializers import UserSerializer, UserAddressSerializer, RegisterSerializer


class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        user = User.objects.create_user(
            email=data["email"],
            phone=data["phone"],
            password=data["password"],
            name=data["name"],
            marketing_consent={"whatsapp": True, "email": True, "sms": False},
        )
        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {"token": token.key, "user": UserSerializer(user).data},
            status=status.HTTP_201_CREATED,
        )


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        identifier = (request.data.get("identifier") or request.data.get("email") or request.data.get("phone") or "").strip()
        password = request.data.get("password") or ""
        if not identifier or not password:
            return Response({"error": "Identifier and password are required."}, status=status.HTTP_400_BAD_REQUEST)

        user = None
        if "@" in identifier:
            user = authenticate(request, username=identifier, password=password)
        else:
            candidate = User.objects.filter(phone=identifier).first()
            if candidate and candidate.check_password(password):
                user = candidate

        if not user:
            return Response({"error": "Invalid credentials."}, status=status.HTTP_401_UNAUTHORIZED)

        token, _ = Token.objects.get_or_create(user=user)
        return Response({"token": token.key, "user": UserSerializer(user).data})


class SendOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        phone = (request.data.get("phone") or "").strip()
        if not phone:
            return Response({"error": "Phone number is required."}, status=status.HTTP_400_BAD_REQUEST)
        code = f"{random.randint(100000, 999999)}"
        OTPVerification.objects.create(
            phone=phone,
            otp_code=code,
            expires_at=timezone.now() + timedelta(minutes=10),
        )
        # In production, dispatch via SMSService / Twilio; in DEBUG return preview for local testing
        payload = {"success": True, "message": "OTP sent successfully."}
        from django.conf import settings
        if settings.DEBUG:
            payload["debug_otp"] = code
        return Response(payload)


class VerifyOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        phone = (request.data.get("phone") or "").strip()
        code = (request.data.get("otp") or "").strip()
        name = (request.data.get("name") or "").strip()
        otp_obj = (
            OTPVerification.objects.filter(
                phone=phone, otp_code=code, is_verified=False, expires_at__gte=timezone.now()
            )
            .order_by("-created_at")
            .first()
        )
        if not otp_obj:
            return Response({"error": "Invalid or expired OTP."}, status=status.HTTP_400_BAD_REQUEST)

        otp_obj.is_verified = True
        otp_obj.save(update_fields=["is_verified"])

        user, created = User.objects.get_or_create(
            phone=phone,
            defaults={"name": name or f"Customer {phone[-4:]}"},
        )
        if name and not user.name:
            user.name = name
            user.save(update_fields=["name"])

        token, _ = Token.objects.get_or_create(user=user)
        return Response({"token": token.key, "user": UserSerializer(user).data, "created": created})


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)

    def patch(self, request):
        serializer = UserSerializer(request.user, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        Token.objects.filter(user=request.user).delete()
        return Response({"success": True})


class UserAddressViewSet(viewsets.ModelViewSet):
    serializer_class = UserAddressSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return UserAddress.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
