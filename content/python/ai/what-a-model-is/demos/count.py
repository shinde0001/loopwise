def count_parameters(inputs):
    weights = inputs
    bias = 1
    return weights + bias


for inputs in [1, 2, 3, 10]:
    print(f"{inputs} inputs: {count_parameters(inputs)} parameters")
