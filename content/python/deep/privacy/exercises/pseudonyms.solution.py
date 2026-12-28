import hashlib
import hmac
import sys

words = sys.stdin.read().split()
key = words[0].encode()
for member in words[1:]:
    code = hmac.new(key, member.encode(), hashlib.sha256).hexdigest()[:8]
    print(member, "->", code)
