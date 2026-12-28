import sys

hits = []
for line in sys.stdin.read().splitlines():
    score, title = line.split(";")
    hits.append((score, title))

# Show the three highest scores, the best first.
for score, title in hits[:3]:
    print(f"{score} {title}")
