def predict(weight, bias, x):
    return weight * x + bias


model = {"weight": 2, "bias": 1}
print(model)
print("For 3 hundred customers:", predict(model["weight"], model["bias"], 3))
model["weight"] = 1
model["bias"] = 2
print(model)
print("For 3 hundred customers:", predict(model["weight"], model["bias"], 3))
