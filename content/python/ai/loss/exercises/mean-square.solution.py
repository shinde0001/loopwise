line = input().split()
if len(line) == 0:
    print("No days")
else:
    total = 0
    for part in line:
        miss = float(part)
        total += miss * miss
    print(f"Loss: {total / len(line):.2f}")
