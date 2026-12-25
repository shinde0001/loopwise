import hashlib
import secrets

plain_ana = hashlib.sha256(b"summer24").hexdigest()
plain_ben = hashlib.sha256(b"summer24").hexdigest()
print("without salt, equal:", plain_ana == plain_ben)

salt_ana = secrets.token_bytes(16)
salt_ben = secrets.token_bytes(16)
salted_ana = hashlib.sha256(salt_ana + b"summer24").hexdigest()
salted_ben = hashlib.sha256(salt_ben + b"summer24").hexdigest()
print("with salt, equal:", salted_ana == salted_ben)
print("salt length:", len(salt_ana), "bytes")
