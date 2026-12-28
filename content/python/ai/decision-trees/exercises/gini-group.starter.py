labels = [int(v) for v in input().split()]

# The share of 1s is sum(labels) / len(labels).
# Gini is 1 minus the share squared minus (1 - share) squared.
