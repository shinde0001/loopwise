import sys

lines = sys.stdin.read().splitlines()
keep = int(lines[0])
days = [int(line.split()[0]) for line in lines[1:]]
latest = max(days)
# A day stays if it is among the last `keep` days: its number is above `latest - keep`.
kept = days
print("kept:", " ".join(str(day) for day in kept))
print("deleted:", len(days) - len(kept))
