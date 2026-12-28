# Average riders per day at eight stations. Nobody says which station is which kind.
stations = [3, 4, 5, 21, 22, 25, 4, 23]

ordered = sorted(stations)
print(ordered)
for i in range(1, len(ordered)):
    print(ordered[i - 1], "to", ordered[i], "gap", ordered[i] - ordered[i - 1])
