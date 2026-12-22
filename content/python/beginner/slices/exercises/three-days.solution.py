count = int(input())
totals = []
for number in range(count):
    totals.append(int(input()))

best = 0
for i in range(1, len(totals) - 2):
    if sum(totals[i:i + 3]) > sum(totals[best:best + 3]):
        best = i
print(f"Days {best + 1} to {best + 3}: {sum(totals[best:best + 3])}")
