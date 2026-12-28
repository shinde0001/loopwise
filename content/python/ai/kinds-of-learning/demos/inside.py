stations = [3, 5, 21, 22]
ordered = sorted(stations)
biggest = 0
start = ordered[0]
for i in range(1, len(ordered)):
    gap = ordered[i] - ordered[i - 1]
    if gap > biggest:
        biggest = gap
        start = ordered[i]
print(start)
