x = [5, 7, 6, 8, 12, 11, 14, 12]
y = [0, 0, 0, 0, 1, 1, 1, 1]
cut = 12

for i in range(len(x)):
    if x[i] >= cut:
        p = 1
    else:
        p = 0
    print(f"{x[i]:2} hundred riders: p = {p}, y = {y[i]}")
