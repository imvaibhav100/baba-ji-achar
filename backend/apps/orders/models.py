import random
import uuid
from django.conf import settings
from django.db import models
from django.utils import timezone


def generate_display_id():
    return f"BA-{random.randint(100000, 999999)}"


class Coupon(models.Model):
    DISCOUNT_TYPE_CHOICES = [("PERCENT", "Percentage"), ("FLAT", "Flat Amount")]

    code = models.CharField(max_length=50, unique=True, db_index=True)
    discount_type = models.CharField(max_length=10, choices=DISCOUNT_TYPE_CHOICES, default="PERCENT")
    discount_value = models.DecimalField(max_digits=10, decimal_places=2)
    min_order_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    max_discount = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    is_active = models.BooleanField(default=True)
    valid_from = models.DateTimeField(default=timezone.now)
    valid_until = models.DateTimeField(null=True, blank=True)
    usage_limit = models.IntegerField(null=True, blank=True)
    times_used = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.code} ({self.discount_type}: {self.discount_value})"


class Order(models.Model):
    STATUS_CHOICES = [
        ("Pending", "Pending"),
        ("Paid", "Paid"),
        ("Pending_Verification", "Pending Verification"),
        ("Processing", "Processing"),
        ("Packed", "Packed"),
        ("Shipped", "Shipped"),
        ("In_Transit", "In Transit"),
        ("Delivered", "Delivered"),
        ("Cancelled", "Cancelled"),
        ("Rejected", "Rejected"),
        ("Pending_Payment", "Pending Payment"),
        ("Payment_Received", "Payment Received"),
        ("COD_Confirmed", "COD Confirmed"),
        ("Refused", "Refused"),
        ("Abandoned", "Abandoned"),
        ("Failed", "Failed"),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    display_id = models.CharField(max_length=40, unique=True, default=generate_display_id, db_index=True)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        related_name="orders",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default="Pending", db_index=True)
    items_subtotal = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    delivery_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    packaging_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    coupon_code = models.CharField(max_length=50, blank=True, default="")

    customer_details = models.JSONField(default=dict)
    customer_phone = models.CharField(max_length=20, blank=True, default="", db_index=True)
    customer_email = models.EmailField(blank=True, default="", db_index=True)

    payment_method = models.CharField(max_length=40, default="RAZORPAY")
    payment_status = models.CharField(max_length=40, default="PENDING")
    payment_details = models.JSONField(default=dict, blank=True)
    utr_number = models.CharField(max_length=100, blank=True, default="")
    razorpay_order_id = models.CharField(max_length=120, blank=True, null=True, db_index=True)
    razorpay_payment_id = models.CharField(max_length=120, blank=True, null=True)
    razorpay_signature = models.CharField(max_length=255, blank=True, default="")

    marketing_consent = models.JSONField(default=dict, blank=True)
    shipping_provider = models.CharField(max_length=40, blank=True, null=True)
    delhivery_waybill = models.CharField(max_length=80, blank=True, null=True, db_index=True)
    delhivery_status = models.CharField(max_length=100, blank=True, null=True)
    delhivery_edd = models.CharField(max_length=60, blank=True, null=True)
    delhivery_last_sync = models.DateTimeField(null=True, blank=True)
    delhivery_last_error = models.TextField(blank=True, null=True)

    custom_note = models.TextField(blank=True, default="")
    shipped_email_sent = models.BooleanField(default=False)
    delivered_email_sent = models.BooleanField(default=False)
    whatsapp_confirmation_sent = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.display_id} ({self.status}) - ₹{self.total_amount}"


class OrderItem(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    order = models.ForeignKey(Order, related_name="items", on_delete=models.CASCADE)
    product_id = models.CharField(max_length=120)
    variant_id = models.CharField(max_length=120)
    product_name = models.CharField(max_length=255)
    size = models.CharField(max_length=60)
    quantity = models.PositiveIntegerField(default=1)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    mrp = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    image = models.CharField(max_length=500, blank=True, default="")
    is_premium_packaging = models.BooleanField(default=False)
    packaging_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)


class OrderTrackingEvent(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    order = models.ForeignKey(Order, related_name="tracking_events", on_delete=models.CASCADE)
    status = models.CharField(max_length=100)
    location = models.CharField(max_length=200, blank=True, default="")
    instructions = models.TextField(blank=True, default="")
    timestamp = models.DateTimeField(default=timezone.now)

    class Meta:
        ordering = ["timestamp"]


class AbandonedCart(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    phone = models.CharField(max_length=20, blank=True, default="", db_index=True)
    email = models.EmailField(blank=True, default="")
    customer_name = models.CharField(max_length=150, blank=True, default="")
    items = models.JSONField(default=list)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    recovered = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class NewsletterSubscriber(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    email = models.EmailField(unique=True)
    name = models.CharField(max_length=150, blank=True, default="")
    is_active = models.BooleanField(default=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)
