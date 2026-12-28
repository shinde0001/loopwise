days = [
    {"temperature": 8, "rain": 1, "trips": 94},
    {"temperature": 15, "rain": 0, "trips": 190},
    {"temperature": 11, "rain": 0, "trips": 160},
]
feature_names = ["temperature", "rain"]

x = []
y = []
for day in days:
    x.append([day[name] for name in feature_names])
    y.append(day["trips"])

print("x =", x)
print("y =", y)
