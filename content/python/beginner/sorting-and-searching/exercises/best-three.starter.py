count = int(input())
totals = []
for number in range(count):
    totals.append(int(input()))

print("Best:", totals[:3])
print("By day:", totals)
