days = [
    {"station": "Harbour", "temperature": 8, "rain": 1, "trips": 94},
    {"station": "Harbour", "temperature": 15, "rain": 0, "trips": 190},
    {"station": "Hill Park", "temperature": 11, "rain": 0, "trips": 105},
]
FEATURES = ["temperature", "rain"]
LABEL = "trips"

x = []
y = []
for day in days:
    row = []
    for name in FEATURES:
        row.append(day[name])
    x.append(row)
    y.append(day[LABEL])

print("features:", FEATURES)
for row, answer in zip(x, y):
    print(row, "->", answer)
print("rows:", len(x), "columns:", len(x[0]))
