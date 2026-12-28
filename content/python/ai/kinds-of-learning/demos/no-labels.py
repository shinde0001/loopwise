# The same eight days, but this time without labels.
x = [5, 7, 6, 8, 12, 11, 14, 12]

ordered = sorted(x)
biggest = 0
start = ordered[0]
for i in range(1, len(ordered)):
    gap = ordered[i] - ordered[i - 1]
    if gap > biggest:
        biggest = gap
        start = ordered[i]
print("the data splits at", start)
print("but nobody said what a group means")
