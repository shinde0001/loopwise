months, rides = [int(v) for v in input().split()]
count = int(input())
centres = []
for _ in range(count):
    centres.append([int(v) for v in input().split()])

best = 0
best_gap = None
for i in range(count):
    gap = (months - centres[i][0]) ** 2 + (rides - centres[i][1]) ** 2
    if best_gap is None or gap < best_gap:
        best = i
        best_gap = gap

print("Group:", best)
print("Gap:", best_gap)
