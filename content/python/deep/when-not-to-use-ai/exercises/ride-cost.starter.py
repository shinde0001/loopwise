import sys

for word in sys.stdin.read().split():
    minutes = int(word)
    # The first 30 minutes are free. Then 10 cents for each started 10 minutes.
    cents = 0
    print(minutes, "->", cents, "cents")
