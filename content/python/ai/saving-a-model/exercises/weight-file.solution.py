import json

count = int(input())
weights = {}
for _ in range(count):
    name, value = input().split()
    weights[name] = float(value)

with open("weights.json", "w") as file:
    json.dump(weights, file)

with open("weights.json") as file:
    loaded = json.load(file)

for name in sorted(loaded, key=lambda name: abs(loaded[name]), reverse=True):
    print(f"{name}: {loaded[name]:.2f}")
print("Same:", loaded == weights)
