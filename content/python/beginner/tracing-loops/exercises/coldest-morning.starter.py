days = int(input())
coldest = 0
icy = 0

for day in range(1, days):
    degrees = int(input())
    if degrees < coldest:
        coldest = degrees
    if degrees <= 3:
        icy += 1

print(f"Coldest: {coldest}")
print(f"Below 3: {icy}")
