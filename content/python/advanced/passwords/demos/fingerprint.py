import hashlib

for text in ["summer24", "summer24", "summer25"]:
    digest = hashlib.sha256(text.encode()).hexdigest()
    print(text, digest[:16], len(digest))
