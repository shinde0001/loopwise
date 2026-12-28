import hashlib
import hmac
import sys

words = sys.stdin.read().split()
key = words[0].encode()
for member in words[1:]:
    # The code is the first 8 characters of the hexdigest of
    # `hmac.new(key, member.encode(), hashlib.sha256)`.
    code = "?"
    print(member, "->", code)
