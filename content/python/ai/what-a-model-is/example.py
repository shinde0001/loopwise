def predict(weight, bias, x):
    return weight * x + bias


settings = [(0, 0), (1, 2), (2, 1)]
print("weight bias |  x=1  x=2  x=3  x=4")
for weight, bias in settings:
    row = ""
    for x in [1, 2, 3, 4]:
        row += f" {predict(weight, bias, x):4.1f}"
    print(f"{weight:6.1f} {bias:4.1f} |{row}")
