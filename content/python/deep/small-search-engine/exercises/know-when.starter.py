import sys

lines = sys.stdin.read().splitlines()
limit = float(lines[0])
hits = []
for line in lines[1:]:
    score, title = line.split(";")
    hits.append((float(score), title))

# Answer only when the best score reaches the limit.
best = hits[0]
print(f"{best[1]} ({best[0]:.2f})")
