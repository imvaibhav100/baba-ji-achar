from django.contrib import admin
from .models import Order, OrderItem, OrderTrackingEvent, Coupon, AbandonedCart, NewsletterSubscriber


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0


class OrderTrackingEventInline(admin.TabularInline):
    model = OrderTrackingEvent
    extra = 0


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("display_id", "status", "payment_method", "payment_status", "total_amount", "delhivery_waybill", "created_at")
    list_filter = ("status", "payment_method", "payment_status")
    search_fields = ("display_id", "customer_phone", "customer_email", "delhivery_waybill")
    inlines = [OrderItemInline, OrderTrackingEventInline]


admin.site.register(Coupon)
admin.site.register(AbandonedCart)
admin.site.register(NewsletterSubscriber)
