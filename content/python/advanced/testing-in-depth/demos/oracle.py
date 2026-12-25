import random


def fee(minutes):
    if minutes <= 30:
        return 0
    if minutes <= 90:
        return 100 + 10 * (minutes - 30)
    return 700 + 5 * (minutes - 100)


def fee_by_minute(minutes):
    total = 0
    for minute in range(1, minutes + 1):
        if minute == 31:
            total += 110
        elif 31 < minute <= 90:
            total += 10
        elif minute > 90:
            total += 5
    return total


rng = random.Random(2026)
failing = None
for _ in range(300):
    minutes = rng.randint(0, 2000)
    if fee(minutes) != fee_by_minute(minutes):
        failing = minutes
        break
print("a random case fails:", failing is not None)
smallest = failing
for minutes in range(failing):
    if fee(minutes) != fee_by_minute(minutes):
        smallest = minutes
        break
print("smallest failing ride:", smallest)
