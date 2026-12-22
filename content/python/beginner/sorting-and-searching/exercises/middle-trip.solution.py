count = int(input())
trips = []
for number in range(count):
    trips.append(int(input()))

in_order = sorted(trips)
half = len(in_order) // 2
if len(in_order) % 2 == 1:
    middle = in_order[half]
else:
    middle = (in_order[half - 1] + in_order[half]) / 2
print(f"Middle: {middle:.1f}")
