import json

weight, bias, x = [float(v) for v in input().split()]

with open("model.json", "w") as file:
    json.dump({"weight": weight, "bias": bias}, file)

with open("model.json") as file:
    loaded = json.load(file)

print("p:", loaded["weight"] * x + loaded["bias"])
