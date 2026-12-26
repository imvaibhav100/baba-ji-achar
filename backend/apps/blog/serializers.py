from rest_framework import serializers
from .models import BlogPost


class BlogPostSerializer(serializers.ModelSerializer):
    titleHi = serializers.CharField(source="title_hi", required=False, allow_blank=True)
    excerptHi = serializers.CharField(source="excerpt_hi", required=False, allow_blank=True)
    contentHi = serializers.CharField(source="content_hi", required=False, allow_blank=True)
    featuredImage = serializers.CharField(source="featured_image", required=False, allow_blank=True)
    publishedDate = serializers.CharField(source="published_date", required=False, allow_blank=True)
    isPublished = serializers.BooleanField(source="is_published", required=False)
    seoTitle = serializers.CharField(source="seo_title", required=False, allow_blank=True)
    seoDescription = serializers.CharField(source="seo_description", required=False, allow_blank=True)

    class Meta:
        model = BlogPost
        fields = [
            "id",
            "slug",
            "category",
            "title",
            "titleHi",
            "excerpt",
            "excerptHi",
            "content",
            "contentHi",
            "author",
            "featuredImage",
            "publishedDate",
            "isPublished",
            "seoTitle",
            "seoDescription",
            "tags",
            "aliases",
            "created_at",
            "updated_at",
        ]
