from bisect import bisect_left

limits = [30, 60, 120]
prices = [100, 150, 250, 400]

for minutes in [10, 30, 31, 60, 200]:
    print(minutes, "minutes:", prices[bisect_left(limits, minutes)], "cents")
