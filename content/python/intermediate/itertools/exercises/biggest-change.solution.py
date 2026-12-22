from itertools import pairwise

docks = [int(text) for text in input().split()]
changes = [abs(b - a) for a, b in pairwise(docks)]
if changes:
    print("biggest change:", max(changes))
else:
    print("no change to compare")
