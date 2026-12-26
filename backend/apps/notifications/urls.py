from django.urls import path
from .views import SendEmailView, SendWhatsAppView, NotifyTelegramView, PresenceView, AIChatView

urlpatterns = [
    path("send-email/", SendEmailView.as_view(), name="send-email"),
    path("send-whatsapp/", SendWhatsAppView.as_view(), name="send-whatsapp"),
    path("notify-telegram/", NotifyTelegramView.as_view(), name="notify-telegram"),
    path("presence/", PresenceView.as_view(), name="presence"),
    path("ai/chat/", AIChatView.as_view(), name="ai-chat"),
]
