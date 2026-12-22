n = int(input())
counts = {}

for i in range(n):
    kind = input()
    counts[kind] = counts.get(kind, 0) + 1

for kind, number in counts.items():
    print(f"{kind}: {number}")
