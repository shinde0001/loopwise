depths = [int(v) for v in input().split()]
leaves = [int(v) for v in input().split()]
folds = int(input())

count = 0
for depth in depths:
    for leaf in leaves:
        print("depth", depth, "leaf", leaf)
        count += 1

print("Settings:", count)
print("Trainings:", count * folds)
