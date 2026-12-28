x = [5, 7, 6, 8, 12, 11, 14, 12]
y = [0, 0, 0, 0, 1, 1, 1, 1]

best = 7
fewest = 99
for cut in range(7, 13):
    wrong = 0
    for i in range(len(x)):
        p = 1 if x[i] >= cut else 0
        if p != y[i]:
            wrong += 1
    print(f"cut {cut:2}: {wrong} wrong")
    if wrong < fewest:
        fewest = wrong
        best = cut
print("learned: cut", best)
