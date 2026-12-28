import sys

for line in sys.stdin.read().split():
    status = int(line)
    # Print `retry` only for errors that waiting can repair.
    if status in [429, 500, 504, 529]:
        print(status, "retry")
    else:
        print(status, "stop")
