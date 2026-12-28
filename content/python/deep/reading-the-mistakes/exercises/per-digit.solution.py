truth = input().split()
guess = input().split()
digit = input()

total = 0
right = 0
for t, g in zip(truth, guess):
    if t == digit:
        total += 1
        if g == digit:
            right += 1
print(f"{right} of {total} right")
