y = [0, 1, 0, 1, 0, 0, 0, 0]
chance = [0.1, 0.9, 0.3, 0.6, 0.7, 0.2, 0.4, 0.05]
border = 0.5

tp = 0
marked = 0
for i in range(len(y)):
    if chance[i] >= border:
        marked += 1
        if y[i] == 1:
            tp += 1

if marked > 0:
    print("precision:", round(tp / marked, 2))
else:
    print("precision: no alarms")
print("recall:", round(tp / sum(y), 2))
