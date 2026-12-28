# Eight days: hundreds of riders (x), and 1 if an extra box was needed (y).
x = [5, 7, 6, 8, 12, 11, 14, 12]
y = [0, 0, 0, 0, 1, 1, 1, 1]

# The baseline: never order an extra box.
wrong = 0
for i in range(len(x)):
    if y[i] != 0:
        wrong += 1
print("baseline 'never order':", wrong, "of", len(x), "days wrong")

# The learned cut from the first lesson.
wrong = 0
for i in range(len(x)):
    p = 1 if x[i] >= 9 else 0
    if p != y[i]:
        wrong += 1
print("learned cut 9:", wrong, "of", len(x), "days wrong")
