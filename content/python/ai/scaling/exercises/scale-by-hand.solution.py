mean, spread, value = [float(n) for n in input().split()]

if spread == 0:
    print("Cannot scale")
else:
    print(f"{(value - mean) / spread:.2f}")
