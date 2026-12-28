y = input().split()
p = input().split()

right = 0
for i in range(len(y)):
    if p[i] == y[i]:
        right += 1

print(f"Right: {right} of {len(y)}")
print(f"Accuracy: {right / len(y):.2f}")
