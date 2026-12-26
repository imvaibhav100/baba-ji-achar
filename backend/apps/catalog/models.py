import uuid
from django.db import models


class Product(models.Model):
    id = models.CharField(max_length=120, primary_key=True)
    category = models.CharField(max_length=80, db_index=True)
    name = models.JSONField(default=dict, help_text="LocalizedString: {en, hi, ...}")
    description = models.JSONField(default=dict)
    tagline = models.JSONField(default=dict, blank=True)
    long_description = models.JSONField(default=dict, blank=True)
    main_image = models.CharField(max_length=500)
    gallery_images = models.JSONField(default=list, blank=True)
    ingredients = models.JSONField(default=list, blank=True)
    is_featured = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True, db_index=True)
    is_upcoming = models.BooleanField(default=False, db_index=True)
    is_special_offer = models.BooleanField(default=False)
    is_new = models.BooleanField(default=False)
    offer_label = models.JSONField(default=dict, blank=True)
    allow_premium_packaging = models.BooleanField(default=False)
    seo_title = models.CharField(max_length=255, blank=True, default="")
    seo_description = models.TextField(blank=True, default="")
    sort_order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["sort_order", "id"]

    def __str__(self):
        return f"{self.name.get('en', self.id)} ({self.category})"


class ProductVariant(models.Model):
    id = models.CharField(max_length=120, primary_key=True)
    product = models.ForeignKey(Product, related_name="variants", on_delete=models.CASCADE)
    size = models.CharField(max_length=60)
    mrp = models.DecimalField(max_digits=10, decimal_places=2)
    price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    original_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    stock = models.IntegerField(default=50)
    weight_grams = models.IntegerField(default=500)

    class Meta:
        ordering = ["mrp"]

    def __str__(self):
        return f"{self.product_id} - {self.size}"


class Review(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    product = models.ForeignKey(Product, related_name="reviews", on_delete=models.CASCADE)
    user_id = models.CharField(max_length=120, blank=True, default="")
    user_name = models.CharField(max_length=150)
    user_phone = models.CharField(max_length=20, blank=True, default="")
    user_email = models.EmailField(blank=True, default="")
    rating = models.PositiveSmallIntegerField(default=5)
    comment = models.TextField(blank=True, default="")
    photos = models.JSONField(default=list, blank=True)
    is_verified_buyer = models.BooleanField(default=False)
    order_id = models.CharField(max_length=120, blank=True, default="")
    is_system_seed = models.BooleanField(default=False)
    date = models.CharField(max_length=40, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.product_id} ({self.rating}★) by {self.user_name}"


class Store(models.Model):
    id = models.CharField(max_length=120, primary_key=True)
    name = models.CharField(max_length=200)
    address = models.TextField()
    city = models.CharField(max_length=100, blank=True, default="")
    phone = models.CharField(max_length=30, blank=True, default="")
    type = models.CharField(max_length=60, blank=True, default="Retail Partner")
    lat = models.FloatField()
    lng = models.FloatField()
    is_active = models.BooleanField(default=True)
    google_maps_url = models.URLField(max_length=500, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["city", "name"]

    def __str__(self):
        return f"{self.name} ({self.city})"


class SiteConfig(models.Model):
    key = models.CharField(max_length=100, primary_key=True)
    value = models.JSONField(default=dict)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.key


class BackInStockAlert(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    variant_id = models.CharField(max_length=120, blank=True, default="")
    email = models.EmailField(blank=True, default="")
    phone = models.CharField(max_length=20, blank=True, default="")
    notified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
