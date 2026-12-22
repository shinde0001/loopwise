stations = ["Harbour", "Market", "Park"]
trips = [
    [12, 9, 30],
    [20, 25, 18],
    [7, 8, 41],
]

for i, row in enumerate(trips):
    print(f"{stations[i]}: {sum(row)}")

saturday = 0
for row in trips:
    saturday += row[2]
print(f"All stations on Saturday: {saturday}")
