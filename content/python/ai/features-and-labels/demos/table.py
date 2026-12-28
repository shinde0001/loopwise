x = [[1], [2], [3], [4]]
y = [3, 5, 7, 9]

for row, answer in zip(x, y):
    print("x =", row, " y =", answer)

new_day = [5]
print("A day that is not in the table, x =", new_day, ": 2 * 5 + 1 =", 2 * new_day[0] + 1)
