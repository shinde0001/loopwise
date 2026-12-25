from bisect import bisect_left, bisect_right

starts = [600, 605, 615, 615, 630, 644, 645, 650, 700]

low = bisect_left(starts, 615)
high = bisect_right(starts, 645)

print("From position", low, "to", high)
print(high - low, "trips:", starts[low:high])
print("A trip at 640 would go to position", bisect_left(starts, 640))
