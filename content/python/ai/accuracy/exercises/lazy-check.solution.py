y = input().split()
p = input().split()

right = 0
for i in range(len(y)):
    if p[i] == y[i]:
        right += 1
model = right / len(y)

zeros = y.count("0")
ones = y.count("1")
lazy = max(zeros, ones) / len(y)

print(f"Model: {model:.2f}")
print(f"Lazy: {lazy:.2f}")
if model > lazy:
    print("Verdict: better than lazy")
else:
    print("Verdict: not better than lazy")
