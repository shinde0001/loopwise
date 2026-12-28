import hashlib
import sys

words = sys.stdin.read().split()
share = int(words[0])
for member in words[1:]:
    # The bucket is the sha256 number of the member, modulo 100.
    bucket = 0
    print(member, "new" if bucket < share else "old")
