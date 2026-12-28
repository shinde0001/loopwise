import sys

lines = sys.stdin.read().splitlines()
limit = int(lines[0])
seen = {}
for line in lines[1:]:
    member, minute = line.split()
    key = (member, minute)
    seen[key] = seen.get(key, 0) + 1
    print("ok" if seen[key] <= limit else "too many")
