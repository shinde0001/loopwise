import hashlib


def bucket(member):
    return int(hashlib.sha256(member.encode()).hexdigest(), 16) % 100


members = [f"M{n:03}" for n in range(1, 201)]
earlier = set()
for share in [0, 10, 25, 50, 100]:
    new = {m for m in members if bucket(m) < share}
    print(f"share {share:3}%: {len(new):3} of 200 members get the new version, earlier ones kept: {earlier <= new}")
    earlier = new
