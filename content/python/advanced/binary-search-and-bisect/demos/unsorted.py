from bisect import bisect_left

starts = [650, 600, 700, 615, 630]

place = bisect_left(starts, 615)
print(place, starts[place] == 615)
