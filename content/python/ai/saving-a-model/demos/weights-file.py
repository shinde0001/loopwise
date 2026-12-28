import json

model = {"weights": [0.0, -0.11, 0.92], "bias": -0.61}

with open("model.json", "w") as file:
    json.dump(model, file)

with open("model.json") as file:
    text = file.read()
print("the file holds:", text)

with open("model.json") as file:
    back = json.load(file)
print("same model:", back == model)
