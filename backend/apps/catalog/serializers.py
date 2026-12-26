from rest_framework import serializers
from .models import Product, ProductVariant, Review, Store, BackInStockAlert


class ProductVariantSerializer(serializers.ModelSerializer):
    mrp = serializers.FloatField()
    price = serializers.FloatField(required=False, allow_null=True)
    originalPrice = serializers.FloatField(source="original_price", required=False, allow_null=True)
    weightGrams = serializers.IntegerField(source="weight_grams", required=False)

    class Meta:
        model = ProductVariant
        fields = ["id", "size", "mrp", "price", "originalPrice", "stock", "weightGrams"]


class ReviewSerializer(serializers.ModelSerializer):
    userId = serializers.CharField(source="user_id", required=False, allow_blank=True)
    userName = serializers.CharField(source="user_name")
    userPhone = serializers.CharField(source="user_phone", required=False, allow_blank=True)
    userEmail = serializers.EmailField(source="user_email", required=False, allow_blank=True)
    isVerifiedBuyer = serializers.BooleanField(source="is_verified_buyer", required=False)
    productId = serializers.CharField(source="product_id")
    orderId = serializers.CharField(source="order_id", required=False, allow_blank=True)
    isSystemSeed = serializers.BooleanField(source="is_system_seed", required=False)

    class Meta:
        model = Review
        fields = [
            "id",
            "userId",
            "userName",
            "userPhone",
            "userEmail",
            "rating",
            "comment",
            "date",
            "photos",
            "isVerifiedBuyer",
            "productId",
            "orderId",
            "isSystemSeed",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def create(self, validated_data):
        product_id = validated_data.pop("product_id")
        product = Product.objects.get(pk=product_id)
        return Review.objects.create(product=product, **validated_data)


class ProductSerializer(serializers.ModelSerializer):
    mainImage = serializers.CharField(source="main_image")
    galleryImages = serializers.JSONField(source="gallery_images", required=False)
    isFeatured = serializers.BooleanField(source="is_featured", required=False)
    isActive = serializers.BooleanField(source="is_active", required=False)
    isUpcoming = serializers.BooleanField(source="is_upcoming", required=False)
    isSpecialOffer = serializers.BooleanField(source="is_special_offer", required=False)
    isNew = serializers.BooleanField(source="is_new", required=False)
    offerLabel = serializers.JSONField(source="offer_label", required=False)
    allowPremiumPackaging = serializers.BooleanField(source="allow_premium_packaging", required=False)
    seoTitle = serializers.CharField(source="seo_title", required=False, allow_blank=True)
    seoDescription = serializers.CharField(source="seo_description", required=False, allow_blank=True)
    longDescription = serializers.JSONField(source="long_description", required=False)
    variants = ProductVariantSerializer(many=True, read_only=True)
    reviews = ReviewSerializer(many=True, read_only=True)
    price = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            "id",
            "category",
            "name",
            "description",
            "tagline",
            "longDescription",
            "mainImage",
            "galleryImages",
            "ingredients",
            "isFeatured",
            "isActive",
            "isUpcoming",
            "isSpecialOffer",
            "isNew",
            "offerLabel",
            "allowPremiumPackaging",
            "seoTitle",
            "seoDescription",
            "variants",
            "reviews",
            "price",
        ]

    def get_price(self, obj):
        variants = list(obj.variants.all())
        if not variants:
            return None
        prices = [float(v.price if v.price is not None else v.mrp) for v in variants]
        return min(prices)


class StoreSerializer(serializers.ModelSerializer):
    isActive = serializers.BooleanField(source="is_active", required=False)
    googleMapsUrl = serializers.URLField(source="google_maps_url", required=False, allow_blank=True)

    class Meta:
        model = Store
        fields = ["id", "name", "address", "city", "phone", "type", "lat", "lng", "isActive", "googleMapsUrl"]


class BackInStockAlertSerializer(serializers.ModelSerializer):
    productId = serializers.CharField(source="product_id")
    variantId = serializers.CharField(source="variant_id", required=False, allow_blank=True)

    class Meta:
        model = BackInStockAlert
        fields = ["id", "productId", "variantId", "email", "phone", "created_at"]
        read_only_fields = ["id", "created_at"]

    def create(self, validated_data):
        product_id = validated_data.pop("product_id")
        product = Product.objects.get(pk=product_id)
        return BackInStockAlert.objects.create(product=product, **validated_data)
