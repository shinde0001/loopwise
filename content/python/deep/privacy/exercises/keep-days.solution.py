import sys

lines = sys.stdin.read().splitlines()
keep = int(lines[0])
days = [int(line.split()[0]) for line in lines[1:]]
latest = max(days)
kept = [day for day in days if day > latest - keep]
print("kept:", " ".join(str(day) for day in kept))
print("deleted:", len(days) - len(kept))
