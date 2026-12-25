from bisect import bisect_left, bisect_right

starts = [i * 1440 // 60000 for i in range(60000)]

low = bisect_left(starts, 615)
high = bisect_right(starts, 645)
print(high - low, "trips between 615 and 645")
