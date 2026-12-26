from rest_framework import viewsets, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.permissions import IsAdminRole
from .models import Product, ProductVariant, Review, Store, SiteConfig, BackInStockAlert
from .serializers import (
    ProductSerializer,
    ReviewSerializer,
    StoreSerializer,
    BackInStockAlertSerializer,
)


class ProductViewSet(viewsets.ModelViewSet):
    serializer_class = ProductSerializer
    lookup_field = "id"

    def get_permissions(self):
        if self.action in ("list", "retrieve"):
            return [AllowAny()]
        return [IsAdminRole()]

    def get_queryset(self):
        qs = Product.objects.prefetch_related("variants", "reviews").all()
        category = self.request.query_params.get("category")
        upcoming = self.request.query_params.get("upcoming")
        include_inactive = self.request.query_params.get("all") == "true"
        if not include_inactive:
            qs = qs.filter(is_active=True)
        if upcoming == "true":
            qs = qs.filter(is_upcoming=True)
        elif upcoming == "false":
            qs = qs.filter(is_upcoming=False)
        if category and category.lower() != "all":
            qs = qs.filter(category__iexact=category)
        return qs


class ReviewViewSet(viewsets.ModelViewSet):
    serializer_class = ReviewSerializer

    def get_permissions(self):
        if self.action in ("list", "retrieve", "create"):
            return [AllowAny()]
        return [IsAdminRole()]

    def get_queryset(self):
        qs = Review.objects.all()
        product_id = self.request.query_params.get("productId")
        if product_id:
            qs = qs.filter(product_id=product_id)
        return qs


class StoreViewSet(viewsets.ModelViewSet):
    serializer_class = StoreSerializer

    def get_permissions(self):
        if self.action in ("list", "retrieve"):
            return [AllowAny()]
        return [IsAdminRole()]

    def get_queryset(self):
        qs = Store.objects.all()
        if self.request.query_params.get("all") != "true":
            qs = qs.filter(is_active=True)
        return qs


class InventoryUpdateView(APIView):
    def get_permissions(self):
        if self.request.method == "GET":
            return [AllowAny()]
        return [IsAdminRole()]

    def get(self, request):
        variants = ProductVariant.objects.select_related("product").all()
        data = [
            {
                "productId": v.product_id,
                "variantId": v.id,
                "size": v.size,
                "stock": v.stock,
                "mrp": float(v.mrp),
                "price": float(v.price) if v.price is not None else float(v.mrp),
            }
            for v in variants
        ]
        return Response({"inventory": data})

    def post(self, request):
        variant_id = request.data.get("variantId")
        stock = request.data.get("stock")
        if not variant_id or stock is None:
            return Response({"error": "variantId and stock are required."}, status=status.HTTP_400_BAD_REQUEST)
        variant = ProductVariant.objects.filter(pk=variant_id).first()
        if not variant:
            return Response({"error": "Variant not found."}, status=status.HTTP_404_NOT_FOUND)
        variant.stock = max(0, int(stock))
        variant.save(update_fields=["stock"])
        return Response({"success": True, "variantId": variant.id, "stock": variant.stock})


class PremiumPackagingConfigView(APIView):
    def get_permissions(self):
        if self.request.method == "GET":
            return [AllowAny()]
        return [IsAdminRole()]

    def get(self, request):
        cfg = SiteConfig.objects.filter(pk="premium_packaging").first()
        if cfg and isinstance(cfg.value, dict):
            return Response(cfg.value)
        # Fallback from Product.allow_premium_packaging
        settings_map = {p.id: p.allow_premium_packaging for p in Product.objects.all()}
        return Response(settings_map)

    def post(self, request):
        product_id = request.data.get("productId")
        enabled = bool(request.data.get("enabled"))
        if product_id:
            Product.objects.filter(pk=product_id).update(allow_premium_packaging=enabled)
            cfg, _ = SiteConfig.objects.get_or_create(pk="premium_packaging", defaults={"value": {}})
            val = dict(cfg.value or {})
            val[product_id] = enabled
            cfg.value = val
            cfg.save()
            return Response(val)
        return Response({"error": "productId is required."}, status=status.HTTP_400_BAD_REQUEST)


class BackInStockView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = BackInStockAlertSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"success": True, "message": "We will notify you when back in stock."}, status=status.HTTP_201_CREATED)
