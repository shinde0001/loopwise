import re
import sys

for line in sys.stdin.read().splitlines():
    # `re.sub(pattern, replacement, text)` gives a new text. The pattern for an
    # address: `[\w.]+@[\w.]*\w`
    print(line)
