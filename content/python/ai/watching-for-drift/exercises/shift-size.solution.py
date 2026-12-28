train = [float(n) for n in input().split()]
now = [float(n) for n in input().split()]

mean = sum(train) / len(train)
spread = (sum((v - mean) ** 2 for v in train) / len(train)) ** 0.5

if spread == 0:
    print("No spread")
else:
    shift = (sum(now) / len(now) - mean) / spread
    print(f"Shift: {shift:.2f}")
    if abs(shift) > 0.5:
        print("Drift")
    else:
        print("Steady")
