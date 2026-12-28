x = [1, 2, 3, 4]
y = [3, 6, 7, 9]


def loss_of(weight, bias):
    total = 0
    for i in range(len(x)):
        miss = weight * x[i] + bias - y[i]
        total += miss * miss
    return total / len(x)


line = input().split()
first = loss_of(float(line[0]), float(line[1]))
second = loss_of(float(line[2]), float(line[3]))
print(f"First: {first:.3f}")
print(f"Second: {second:.3f}")
if first < second:
    print("Better: first")
elif second < first:
    print("Better: second")
else:
    print("Better: same")
