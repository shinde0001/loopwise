count = int(input())
totals = []
for number in range(count):
    totals.append(int(input()))

ranking = sorted(totals, reverse=True)
print("Best:", ranking[:3])
print("By day:", totals)
