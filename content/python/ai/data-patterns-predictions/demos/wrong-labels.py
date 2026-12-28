x = [5, 7, 6, 8, 12, 11, 14, 12]
y = [0, 1, 0, 1, 1, 1, 1, 1]

best = 1
fewest = 99
for cut in range(1, 26):
    wrong = 0
    for i in range(len(x)):
        p = 1 if x[i] >= cut else 0
        if p != y[i]:
            wrong += 1
    if wrong < fewest:
        fewest = wrong
        best = cut
print("learned: cut", best, "mistakes", fewest)
print("a day with 8 hundred riders:", 1 if 8 >= best else 0)
