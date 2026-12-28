import sys


def good_outcomes(limit, results):
    """Count the questions that end well with this limit."""
    return 0


lines = sys.stdin.read().splitlines()
limits = [float(x) for x in lines[0].split()]
results = []
for line in lines[1:]:
    score, kind = line.split(";")
    results.append((float(score), kind))

# Print each limit with its count, then the best limit.
