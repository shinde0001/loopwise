import hashlib
import sys

words = sys.stdin.read().split()
share = int(words[0])
for member in words[1:]:
    bucket = int(hashlib.sha256(member.encode()).hexdigest(), 16) % 100
    print(member, "new" if bucket < share else "old")
