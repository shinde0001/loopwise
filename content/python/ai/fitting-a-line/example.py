x = [1, 2, 3, 4]
y = [3, 5, 7, 9]


def predict(weight, bias, value):
    return weight * value + bias


def show_misses(weight, bias):
    misses = []
    for i in range(len(x)):
        p = predict(weight, bias, x[i])
        misses.append(p - y[i])
    print(f"weight {weight} bias {bias} | misses {misses}")


show_misses(0, 0)
show_misses(1, 0)
show_misses(2, 0)
show_misses(2, 1)
