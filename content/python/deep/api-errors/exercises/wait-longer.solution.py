import sys

lines = sys.stdin.read().split()
tries = int(lines[0])
outcomes = lines[1:]  # "ok" or an error number, one for each try

delay = 1
for attempt, outcome in enumerate(outcomes, start=1):
    if outcome == "ok":
        print("answered")
        break
    # All these errors may be retried. Wait, double the wait, and stop in time.
    if attempt == tries:
        print("give up")
        break
    print(f"wait {delay}")
    delay = min(delay * 2, 8)
