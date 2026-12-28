import sys


def good_outcomes(limit, results):
    """Count the questions that end well with this limit."""
    good = 0
    for score, kind in results:
        answered = score >= limit
        if kind == "right" and answered:
            good += 1
        elif kind == "nopage" and not answered:
            good += 1
        elif kind == "wrong" and not answered:
            good += 1
    return good


lines = sys.stdin.read().splitlines()
limits = [float(x) for x in lines[0].split()]
results = []
for line in lines[1:]:
    score, kind = line.split(";")
    results.append((float(score), kind))

# Print each limit with its count, then the best limit.
for limit in limits:
    print(f"{limit:.2f}: {good_outcomes(limit, results)} of {len(results)}")
best = max(sorted(limits), key=lambda limit: good_outcomes(limit, results))
print(f"Best: {best:.2f}")
