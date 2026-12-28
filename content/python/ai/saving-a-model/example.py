import json

weights = {"months": 0.0, "rides": -0.11, "complaints": 0.92}
bias = -0.61
text = json.dumps({"weights": weights, "bias": bias})
print(text)

back = json.loads(text)
score = back["bias"]
for name, value in [("months", 12), ("rides", 4), ("complaints", 2)]:
    score += back["weights"][name] * value
print("same score:", round(score, 2))
