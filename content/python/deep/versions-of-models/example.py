import hashlib


def bucket(member):
    digest = hashlib.sha256(member.encode()).hexdigest()
    return int(digest, 16) % 100


def pick(member, share):
    return "new" if bucket(member) < share else "old"


for member in ["M001", "M002", "M003", "M004", "M005", "M006"]:
    print(member, bucket(member), pick(member, 30))
