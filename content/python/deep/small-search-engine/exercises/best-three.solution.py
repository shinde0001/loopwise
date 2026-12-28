import sys

hits = []
for line in sys.stdin.read().splitlines():
    score, title = line.split(";")
    hits.append((float(score), title))

# Show the three highest scores, the best first.
hits.sort(key=lambda hit: hit[0], reverse=True)
for score, title in hits[:3]:
    print(f"{score:.2f} {title}")
