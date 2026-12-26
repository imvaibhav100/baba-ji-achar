import json
from pathlib import Path
from django.core.management.base import BaseCommand
from apps.catalog.models import Product, ProductVariant, Store, SiteConfig
from apps.blog.models import BlogPost


class Command(BaseCommand):
    help = "Seed Babaji Achar products, stores, and blogs into PostgreSQL"

    def handle(self, *args, **options):
        base_dir = Path(__file__).resolve().parents[2]
        products_file = base_dir / "seed_products.json"
        blogs_file = base_dir / "seed_blogs.json"

        if products_file.exists():
            products = json.loads(products_file.read_text(encoding="utf-8"))
            created_count = 0
            for idx, item in enumerate(products):
                prod, created = Product.objects.update_or_create(
                    id=item["id"],
                    defaults={
                        "category": item.get("category", "Pickles"),
                        "name": item.get("name", {}),
                        "description": item.get("description", {}),
                        "tagline": item.get("tagline", {}),
                        "long_description": item.get("longDescription", {}),
                        "main_image": item.get("mainImage", ""),
                        "gallery_images": item.get("galleryImages", []),
                        "ingredients": item.get("ingredients", []),
                        "is_featured": bool(item.get("isFeatured", False)),
                        "is_active": bool(item.get("isActive", True)),
                        "is_upcoming": bool(item.get("isUpcoming", False)),
                        "is_special_offer": bool(item.get("isSpecialOffer", False)),
                        "is_new": bool(item.get("isNew", False)),
                        "offer_label": item.get("offerLabel", {}),
                        "allow_premium_packaging": bool(item.get("allowPremiumPackaging", False)),
                        "seo_title": item.get("seoTitle", ""),
                        "seo_description": item.get("seoDescription", ""),
                        "sort_order": idx,
                    },
                )
                for v in item.get("variants", []):
                    ProductVariant.objects.update_or_create(
                        id=v["id"],
                        defaults={
                            "product": prod,
                            "size": v.get("size", "250g"),
                            "mrp": v.get("mrp", 0),
                            "price": v.get("price"),
                            "original_price": v.get("originalPrice"),
                            "stock": v.get("stock", 50),
                        },
                    )
                if created:
                    created_count += 1
            self.stdout.write(self.style.SUCCESS(f"Seeded {len(products)} products ({created_count} new)."))

        # Seed default Prayagraj flagship store
        Store.objects.update_or_create(
            id="bhojnamrit-prayagraj-hq",
            defaults={
                "name": "Bhojnamrit Foods (Babaji Achar) - Prayagraj",
                "address": "Prayagraj, Uttar Pradesh, India",
                "city": "Prayagraj",
                "phone": "917754865997",
                "type": "Flagship Kitchen & Store",
                "lat": 25.4358,
                "lng": 81.8463,
                "is_active": True,
                "google_maps_url": "https://maps.google.com/?q=Prayagraj,Uttar+Pradesh",
            },
        )

        # Seed premium packaging defaults for Sweets
        pkg_map = {p.id: p.allow_premium_packaging for p in Product.objects.all()}
        SiteConfig.objects.update_or_create(pk="premium_packaging", defaults={"value": pkg_map})

        if blogs_file.exists():
            blogs = json.loads(blogs_file.read_text(encoding="utf-8"))
            b_count = 0
            for b in blogs:
                slug = b.get("slug")
                if not slug:
                    continue
                tags = b.get("tags") or []
                cat = "Sweets" if any("sweet" in t.lower() or "laddu" in t.lower() or "ghee" in t.lower() for t in tags) else "Pickles"
                BlogPost.objects.update_or_create(
                    slug=slug,
                    defaults={
                        "category": cat,
                        "title": b.get("title", slug),
                        "title_hi": b.get("titleHi", ""),
                        "excerpt": b.get("excerpt", ""),
                        "excerpt_hi": b.get("excerptHi", ""),
                        "content": b.get("content", b.get("excerpt", "")),
                        "content_hi": b.get("contentHi", ""),
                        "author": b.get("author", "Bhojnamrit Foods"),
                        "featured_image": b.get("featuredImage", "/images/logo.png"),
                        "published_date": b.get("publishedDate", ""),
                        "is_published": b.get("isPublished", True),
                        "seo_title": b.get("seoTitle", ""),
                        "seo_description": b.get("seoDescription", ""),
                        "tags": tags,
                        "aliases": b.get("aliases", []),
                    },
                )
                b_count += 1
            self.stdout.write(self.style.SUCCESS(f"Seeded {b_count} blog posts."))
