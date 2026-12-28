n = int(input())
best_plan = ""
best_total = -1
for _ in range(n):
    line = input().split(",")
    total = sum(int(word) for word in line[1:])
    if total > best_total:
        best_total = total
        best_plan = line[0]
print(f"Best plan: {best_plan} ({best_total})")
