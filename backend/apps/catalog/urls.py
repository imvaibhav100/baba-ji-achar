from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    ProductViewSet,
    ReviewViewSet,
    StoreViewSet,
    InventoryUpdateView,
    PremiumPackagingConfigView,
    BackInStockView,
)

router = DefaultRouter()
router.register("products", ProductViewSet, basename="product")
router.register("reviews", ReviewViewSet, basename="review")
router.register("stores", StoreViewSet, basename="store")

urlpatterns = [
    path("", include(router.urls)),
    path("inventory/", InventoryUpdateView.as_view(), name="inventory"),
    path("admin/premium-packaging/", PremiumPackagingConfigView.as_view(), name="premium-packaging"),
    path("notify-back-in-stock/", BackInStockView.as_view(), name="notify-back-in-stock"),
]
