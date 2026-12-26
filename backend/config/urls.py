"""Root URL configuration for Babaji Achar backend."""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse


def health_ping(request):
    return JsonResponse({"status": "ok", "service": "babaji-achar-official-api"})


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/ping/", health_ping, name="api-ping"),
    path("api/auth/", include("apps.accounts.urls")),
    path("api/", include("apps.catalog.urls")),
    path("api/", include("apps.orders.urls")),
    path("api/delhivery/", include("apps.logistics.urls")),
    path("api/", include("apps.blog.urls")),
    path("api/", include("apps.notifications.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
