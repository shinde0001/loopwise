import sys

# One word for each request, in order: what the service would answer, "ok" or "fail".
outcomes = sys.stdin.read().split()

failures = 0  # failures in a row
skip = 0      # how many requests to leave out
for outcome in outcomes:
    # Leave out requests while the breaker is open.
    if skip > 0:
        print("skipped")
        skip -= 1
        continue
    if outcome == "ok":
        print("answered")
        failures = 0
    else:
        print("failed")
        failures += 1
        if failures == 3:
            skip = 2
            failures = 0
