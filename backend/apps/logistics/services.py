import json
import re
from django.conf import settings


def sanitize_for_delhivery(value: str) -> str:
    if not value:
        return ""
    return re.sub(r"[&#%;\\]", " ", str(value)).strip()


class DelhiveryClient:
    def __init__(self):
        self.token = settings.DELHIVERY_API_TOKEN
        self.base_url = settings.DELHIVERY_BASE_URL.rstrip("/")
        self.origin = settings.DELHIVERY_ORIGIN_PINCODE
        self.pickup_location = settings.DELHIVERY_PICKUP_LOCATION

    def _headers(self):
        return {
            "Authorization": f"Token {self.token}",
            "Accept": "application/json",
            "Content-Type": "application/json",
        }

    def check_serviceability(self, pincode: str):
        if not self.token:
            return {"is_serviceable": True, "mode": "fallback", "pincode": pincode}
        import requests
        url = f"{self.base_url}/c/api/pin-codes/json/?filter_codes={pincode}"
        resp = requests.get(url, headers=self._headers(), timeout=10)
        data = resp.json()
        codes = data.get("delivery_codes") or []
        return {"is_serviceable": len(codes) > 0, "details": codes}

    def calculate_rate(self, dest_pincode: str, weight_grams: int = 500, is_cod: bool = False):
        if not self.token:
            base = 60 + max(0, (weight_grams - 500) // 500) * 35
            cod_fee = 40 if is_cod else 0
            return {
                "success": True,
                "shipping_charges": base,
                "cod_charges": cod_fee,
                "service_tax": round((base + cod_fee) * 0.18, 2),
                "total_amount": round((base + cod_fee) * 1.18, 2),
                "pickup_pincode": self.origin,
                "delivery_pincode": dest_pincode,
                "weight": weight_grams,
            }
        import requests
        pt = "COD" if is_cod else "Pre-paid"
        url = (
            f"{self.base_url}/api/kinko/v1/invoice/charges/.json"
            f"?md=S&ss=Delivered&d_pin={dest_pincode}&o_pin={self.origin}&cgm={weight_grams}&pt={pt}"
        )
        resp = requests.get(url, headers=self._headers(), timeout=10)
        data = resp.json()
        item = data[0] if isinstance(data, list) and data else data
        return {"success": True, **(item if isinstance(item, dict) else {"raw": item})}

    def track_waybill(self, waybill: str):
        if not self.token:
            return {"error": "DELHIVERY_API_TOKEN is not configured."}
        import requests
        url = f"{self.base_url}/api/v1/packages/json/?waybill={waybill}"
        resp = requests.get(url, headers=self._headers(), timeout=10)
        return resp.json()

    def create_shipment(self, order):
        if not self.token:
            return {"success": False, "error": "DELHIVERY_API_TOKEN is not configured."}
        import requests
        cd = order.customer_details or {}
        payload = {
            "shipments": [
                {
                    "name": sanitize_for_delhivery(cd.get("fullName") or cd.get("name") or "Customer"),
                    "add": sanitize_for_delhivery(cd.get("address") or cd.get("street") or ""),
                    "pin": str(cd.get("pincode") or ""),
                    "city": sanitize_for_delhivery(cd.get("city") or ""),
                    "state": sanitize_for_delhivery(cd.get("state") or ""),
                    "country": "India",
                    "phone": str(cd.get("phone") or order.customer_phone),
                    "order": order.display_id,
                    "payment_mode": "COD" if "COD" in (order.payment_method or "").upper() else "Prepaid",
                    "total_amount": float(order.total_amount),
                    "cod_amount": float(order.total_amount) if "COD" in (order.payment_method or "").upper() else 0,
                    "products_desc": "Homemade Pickles & Sweets",
                    "shipping_mode": "Surface",
                }
            ],
            "pickup_location": {"name": self.pickup_location},
        }
        url = f"{self.base_url}/api/cmu/create.json"
        resp = requests.post(
            url,
            headers={"Authorization": f"Token {self.token}", "Accept": "application/json"},
            data=f"format=json&data={json.dumps(payload)}",
            timeout=15,
        )
        return resp.json()
