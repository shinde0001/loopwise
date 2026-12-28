size = int(input())
count = int(input())
best_name, best_mean = None, -1
for _ in range(count):
    name, *rights = input().split()
    mean = sum(int(r) for r in rights) / (size * len(rights))
    if mean > best_mean:
        best_name, best_mean = name, mean
print(f"Best: {best_name} {best_mean:.2f}")
