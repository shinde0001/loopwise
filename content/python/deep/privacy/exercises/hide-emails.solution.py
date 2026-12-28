import re
import sys

for line in sys.stdin.read().splitlines():
    print(re.sub(r"[\w.]+@[\w.]*\w", "[email]", line))
