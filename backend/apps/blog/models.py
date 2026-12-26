import uuid
from django.db import models


class BlogPost(models.Model):
    CATEGORY_CHOICES = [
        ("Pickles", "Pickles"),
        ("Sweets", "Sweets"),
        ("Spices", "Spices"),
        ("Health", "Health & Ayurveda"),
        ("Heritage", "Culinary Heritage"),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    slug = models.SlugField(max_length=255, unique=True, db_index=True)
    category = models.CharField(max_length=40, choices=CATEGORY_CHOICES, default="Pickles", db_index=True)
    title = models.CharField(max_length=300)
    title_hi = models.CharField(max_length=300, blank=True, default="")
    excerpt = models.TextField(blank=True, default="")
    excerpt_hi = models.TextField(blank=True, default="")
    content = models.TextField()
    content_hi = models.TextField(blank=True, default="")
    author = models.CharField(max_length=150, default="Bhojnamrit Foods Editorial")
    featured_image = models.CharField(max_length=500, blank=True, default="/images/logo.png")
    published_date = models.CharField(max_length=40, blank=True, default="")
    is_published = models.BooleanField(default=True, db_index=True)
    seo_title = models.CharField(max_length=300, blank=True, default="")
    seo_description = models.TextField(blank=True, default="")
    tags = models.JSONField(default=list, blank=True)
    aliases = models.JSONField(default=list, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-published_date", "-created_at"]

    def __str__(self):
        return self.title
