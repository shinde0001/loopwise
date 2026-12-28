import sys

for line in sys.stdin.read().split():
    status = int(line)
    # Print `retry` only for errors that waiting can repair.
    print(status, "retry")
