training = [float(n) for n in input().split()]
new = [float(n) for n in input().split()]

if not training or max(training) == min(training):
    print("Cannot scale")
else:
    low = min(training)
    high = max(training)
    print([round((v - low) / (high - low), 2) for v in new])
    outside = [v for v in new if v < low or v > high]
    print("Outside the range:", len(outside))
