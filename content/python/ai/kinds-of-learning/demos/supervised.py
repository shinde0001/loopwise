# Every day comes with the right answer: the data has labels.
x = [5, 7, 6, 8, 12, 11, 14, 12]
y = [0, 0, 0, 0, 1, 1, 1, 1]

biggest_quiet = 0
for i in range(len(x)):
    if y[i] == 0 and x[i] > biggest_quiet:
        biggest_quiet = x[i]
print("busiest day without a box:", biggest_quiet)
print("cut:", biggest_quiet + 1)
