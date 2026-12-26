from django.contrib import admin
from .models import Product, ProductVariant, Review, Store, SiteConfig, BackInStockAlert


class ProductVariantInline(admin.TabularInline):
    model = ProductVariant
    extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("id", "category", "is_featured", "is_active", "is_upcoming", "allow_premium_packaging")
    list_filter = ("category", "is_active", "is_featured", "is_upcoming")
    search_fields = ("id", "name")
    inlines = [ProductVariantInline]


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ("product", "user_name", "rating", "is_verified_buyer", "created_at")
    list_filter = ("rating", "is_verified_buyer")


@admin.register(Store)
class StoreAdmin(admin.ModelAdmin):
    list_display = ("name", "city", "type", "is_active")
    list_filter = ("city", "is_active")


admin.site.register(SiteConfig)
admin.site.register(BackInStockAlert)
