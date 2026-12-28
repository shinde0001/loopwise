line = input().split()
weight = float(line[0])
bias = float(line[1])
x = float(line[2])
p = weight * x + bias
print(f"{p:.1f}")
