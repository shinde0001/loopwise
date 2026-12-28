count = int(input())
best_depth, best_val = None, -1
most_depth, most_train = None, -1
for _ in range(count):
    depth, train, val = (int(v) for v in input().split())
    if val > best_val:
        best_depth, best_val = depth, val
    if train > most_train:
        most_depth, most_train = depth, train

print("Best depth:", best_depth)
print("Most training:", most_depth)
