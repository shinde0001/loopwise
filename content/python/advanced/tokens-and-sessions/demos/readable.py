import hashlib
import hmac

KEY = b"station-key-2026"
data = "user=ana;role=customer"
token = data + "." + hmac.new(KEY, data.encode(), hashlib.sha256).hexdigest()

print(token.split(".")[0])
