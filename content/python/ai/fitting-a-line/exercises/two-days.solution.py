line = input().split()
x1 = float(line[0])
y1 = float(line[1])
x2 = float(line[2])
y2 = float(line[3])
if x1 == x2:
    print("No single line")
else:
    weight = (y2 - y1) / (x2 - x1)
    bias = y1 - weight * x1
    print(f"Weight {weight:.1f}, bias {bias:.1f}")
