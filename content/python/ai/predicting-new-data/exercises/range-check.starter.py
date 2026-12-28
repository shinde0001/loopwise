count = int(input())
limits = []
for _ in range(count):
    name, low, high = input().split()
    limits.append((name, low, high))

member = {}
for pair in input().split():
    name, value = pair.split("=")
    member[name] = float(value)

# For each column in order, print "name: missing" or "name: outside low-high", else "All fine" at the end.
