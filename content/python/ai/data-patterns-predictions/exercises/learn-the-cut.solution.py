x = [int(word) for word in input().split()]
y = [int(word) for word in input().split()]

best = 1
fewest = len(x) + 1
for cut in range(1, 26):
    wrong = 0
    for i in range(len(x)):
        p = 1 if x[i] >= cut else 0
        if p != y[i]:
            wrong += 1
    if wrong < fewest:
        fewest = wrong
        best = cut
print(f"Best cut: {best}, mistakes: {fewest}")
