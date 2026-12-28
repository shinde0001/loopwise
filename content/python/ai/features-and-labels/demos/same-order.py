weights = [4.0, -45.0]


def predict(row):
    return weights[0] * row[0] + weights[1] * row[1]


print(predict([20, 1]))
print(predict([1, 20]))
