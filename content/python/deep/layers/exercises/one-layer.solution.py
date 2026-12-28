x = [float(t) for t in input().split()]
count = int(input())
rows = [[float(t) for t in input().split()] for _ in range(count)]

for row in rows:
    z = row[-1]
    for i in range(len(x)):
        z += row[i] * x[i]
    print(f"{max(0, z):.2f}")
