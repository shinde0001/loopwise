values = [int(word) for word in input().split()]

ordered = sorted(values)
biggest = 0
start = ordered[0]
for i in range(1, len(ordered)):
    gap = ordered[i] - ordered[i - 1]
    if gap > biggest:
        biggest = gap
        start = ordered[i]
print("A new group starts at", start)
