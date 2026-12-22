n = int(input())
for _ in range(n):
    driver, *readings = input().split(";")
    numbers = []
    for reading in readings:
        numbers.append(int(reading))
    legs = []
    for old, new in zip(numbers, numbers[1:]):
        legs.append(new - old)
    if not legs:
        print(f"{driver}: no trip")
    elif min(legs) < 0:
        print(f"{driver}: check the readings")
    else:
        print(f"{driver}: {len(legs)} legs, longest {max(legs)} km")
