x = [1, 2, 3, 4]
y = [3, 5, 7, 9]
line = input().split()
weight = float(line[0])
bias = float(line[1])
predictions = []
for value in x:
    predictions.append(weight * value + bias)
print(predictions)
if predictions == y:
    print("fits")
else:
    print("does not fit")
