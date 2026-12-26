from django.test import TestCase
from rest_framework.test import APIClient
from apps.catalog.models import Product, ProductVariant
from apps.blog.models import BlogPost
from apps.orders.models import Coupon


class BabajiBackendAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.product = Product.objects.create(
            id="aam-ka-achar-01",
            category="Pickles",
            name={"en": "Authentic Mango Pickle", "hi": "आम का अचार"},
            description={"en": "Homemade mango pickle", "hi": "घर का बना आम का अचार"},
            main_image="/images/mango.jpg",
            is_active=True,
        )
        ProductVariant.objects.create(
            id="aam-500g", product=self.product, size="500g", mrp=350, price=299, stock=25
        )
        BlogPost.objects.create(
            slug="amla-pickle-benefits",
            category="Pickles",
            title="Amla Pickle Benefits",
            content="Rich in Vitamin C.",
            is_published=True,
        )

    def test_ping(self):
        res = self.client.get("/api/ping/")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()["status"], "ok")

    def test_products_list(self):
        res = self.client.get("/api/products/")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        results = data.get("results", data)
        self.assertEqual(len(results), 1)
        self.assertEqual(results[0]["id"], "aam-ka-achar-01")

    def test_blogs_list(self):
        res = self.client.get("/api/blogs/")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        results = data.get("results", data)
        self.assertEqual(len(results), 1)

    def test_auth_register_and_login(self):
        reg = self.client.post(
            "/api/auth/register/",
            {"name": "Utkarsh", "email": "test@babajiachar.in", "password": "secret123"},
            format="json",
        )
        self.assertEqual(reg.status_code, 201)
        self.assertIn("token", reg.json())

        login = self.client.post(
            "/api/auth/login/",
            {"identifier": "test@babajiachar.in", "password": "secret123"},
            format="json",
        )
        self.assertEqual(login.status_code, 200)
        self.assertIn("token", login.json())

    def test_order_create_and_track(self):
        payload = {
            "status": "Pending",
            "itemsSubtotal": 299,
            "deliveryFee": 60,
            "packagingFee": 0,
            "discountAmount": 0,
            "totalAmount": 359,
            "paymentMethod": "COD",
            "customerDetails": {
                "fullName": "Rahul Sharma",
                "phone": "9876543210",
                "city": "Prayagraj",
                "state": "Uttar Pradesh",
                "pincode": "211001",
            },
            "items": [
                {
                    "productId": "aam-ka-achar-01",
                    "variantId": "aam-500g",
                    "productName": "Authentic Mango Pickle",
                    "size": "500g",
                    "quantity": 1,
                    "price": 299,
                }
            ],
        }
        res = self.client.post("/api/orders/", payload, format="json")
        self.assertEqual(res.status_code, 201)
        display_id = res.json()["displayId"]

        track = self.client.get(f"/api/orders/track/?orderId={display_id}")
        self.assertEqual(track.status_code, 200)
        self.assertEqual(track.json()["displayId"], display_id)

    def test_coupon_validation_requires_db_entry(self):
        res = self.client.post("/api/coupons/validate/", {"code": "FAKE50", "subtotal": 500}, format="json")
        self.assertEqual(res.status_code, 404)

        Coupon.objects.create(code="HERITAGE10", discount_type="PERCENT", discount_value=10, is_active=True)
        res2 = self.client.post("/api/coupons/validate/", {"code": "HERITAGE10", "subtotal": 500}, format="json")
        self.assertEqual(res2.status_code, 200)
        self.assertEqual(res2.json()["discountAmount"], 50.0)
