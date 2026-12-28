import sys

# One word for each request, in order: what the service would answer, "ok" or "fail".
outcomes = sys.stdin.read().split()

failures = 0  # failures in a row
skip = 0      # how many requests to leave out
for outcome in outcomes:
    # Leave out requests while the breaker is open.
    if outcome == "ok":
        print("answered")
    else:
        print("failed")
