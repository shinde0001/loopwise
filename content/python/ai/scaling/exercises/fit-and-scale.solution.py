training = [float(n) for n in input().split()]
new = [float(n) for n in input().split()]

if not training:
    print("Cannot scale")
else:
    mean = sum(training) / len(training)
    spread = (sum((v - mean) ** 2 for v in training) / len(training)) ** 0.5
    if spread == 0:
        print("Cannot scale")
    else:
        print([round((v - mean) / spread, 2) for v in new])
