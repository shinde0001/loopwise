import sys

kinds = sys.stdin.read().split()
for kind in ["answer", "declined", "error"]:
    # Count the words equal to this kind, and turn the count into a percent of all words.
    count = 0
    print(f"{kind} {count}%")
