from bisect import bisect_left

limits = [30, 60, 120]
prices = [100, 150, 250, 400]

text = input().strip()
if not text.isdigit() or int(text) == 0:
    print("Not a ride")
else:
    minutes = int(text)
    print(f"{minutes} minutes: {prices[bisect_left(limits, minutes)]} cents")
