from django.conf import settings
from django.core.mail import send_mail
from django.core.cache import cache
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView


class SendEmailView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        to_email = request.data.get("to")
        subject = request.data.get("subject", "Bhojnamrit Foods - Babaji Achar")
        message = request.data.get("text") or request.data.get("message") or ""
        html_message = request.data.get("html")
        if not to_email:
            return Response({"error": "Recipient email 'to' is required."}, status=status.HTTP_400_BAD_REQUEST)
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[to_email] if isinstance(to_email, str) else list(to_email),
            html_message=html_message,
            fail_silently=True,
        )
        return Response({"success": True})


class SendWhatsAppView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        phone = request.data.get("phone")
        template_name = request.data.get("templateName", "order_confirmation")
        if not phone:
            return Response({"error": "phone is required."}, status=status.HTTP_400_BAD_REQUEST)
        if not settings.WHATSAPP_ACCESS_TOKEN or not settings.WHATSAPP_PHONE_NUMBER_ID:
            return Response({"success": False, "configured": False, "message": "WhatsApp API not configured."})
        import requests
        url = f"https://graph.facebook.com/v20.0/{settings.WHATSAPP_PHONE_NUMBER_ID}/messages"
        payload = {
            "messaging_product": "whatsapp",
            "to": phone,
            "type": "template",
            "template": {"name": template_name, "language": {"code": "en"}},
        }
        resp = requests.post(
            url,
            headers={"Authorization": f"Bearer {settings.WHATSAPP_ACCESS_TOKEN}"},
            json=payload,
            timeout=10,
        )
        return Response({"success": resp.ok, "status": resp.status_code})


class NotifyTelegramView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        text = request.data.get("message") or ""
        if not text:
            return Response({"error": "message is required."}, status=status.HTTP_400_BAD_REQUEST)
        if not settings.TELEGRAM_BOT_TOKEN or not settings.TELEGRAM_ADMIN_CHAT_ID:
            return Response({"success": False, "configured": False})
        import requests
        url = f"https://api.telegram.org/bot{settings.TELEGRAM_BOT_TOKEN}/sendMessage"
        resp = requests.post(
            url,
            json={"chat_id": settings.TELEGRAM_ADMIN_CHAT_ID, "text": text, "parse_mode": "HTML"},
            timeout=10,
        )
        return Response({"success": resp.ok})


class PresenceView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        session_id = request.data.get("sessionId") or "anon"
        active = cache.get("active_sessions", {})
        import time
        now = time.time()
        active[session_id] = now
        active = {k: v for k, v in active.items() if now - v < 120}
        cache.set("active_sessions", active, timeout=300)
        return Response({"activeUsers": len(active)})

    def get(self, request):
        active = cache.get("active_sessions", {})
        return Response({"activeUsers": len(active)})


class AIChatView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        prompt = (request.data.get("message") or "").strip()
        if not prompt:
            return Response({"error": "message is required."}, status=status.HTTP_400_BAD_REQUEST)
        if not settings.GEMINI_API_KEY:
            return Response({
                "reply": "Namaste! Welcome to Bhojnamrit Foods (Babaji Achar). Ask us about our homemade pickles, pure desi ghee sweets, or order tracking!"
            })
        try:
            import google.generativeai as genai
            genai.configure(api_key=settings.GEMINI_API_KEY)
            model = genai.GenerativeModel("gemini-2.5-flash")
            system_ctx = (
                "You are the helpful culinary assistant for Bhojnamrit Foods (Babaji Achar) from Prayagraj. "
                "Answer concisely about homemade pickles, pure desi ghee sweets, buknu masala, and pan-India delivery."
            )
            res = model.generate_content(f"{system_ctx}\n\nCustomer: {prompt}")
            return Response({"reply": res.text})
        except Exception as exc:
            return Response({"error": str(exc)}, status=status.HTTP_502_BAD_GATEWAY)
