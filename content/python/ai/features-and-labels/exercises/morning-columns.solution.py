names = input().split()
KNOWN = ["date", "station", "weather", "temperature"]

features = []
left_out = []
label = None
for name in names:
    if name == "trips":
        label = name
    elif name in KNOWN:
        features.append(name)
    else:
        left_out.append(name)

print("Label:", label if label else "none")
print("Features:", " ".join(features) if features else "none")
print("Leave out:", " ".join(left_out) if left_out else "nothing")
