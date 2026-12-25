import random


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


def fast_a(minutes):
    return 0 if minutes <= 30 else min(700, 100 + 10 * (minutes - 30)) + 5 * max(0, minutes - 90)


def fast_b(minutes):
    return 0 if minutes <= 30 else min(700, 100 + 10 * (minutes - 30)) + 5 * max(0, minutes - 91)


def fast_c(minutes):
    return 0 if minutes < 30 else min(700, 100 + 10 * (minutes - 30)) + 5 * max(0, minutes - 90)


def fast_d(minutes):
    if minutes >= 1440:
        return 2000
    return 0 if minutes <= 30 else min(700, 100 + 10 * (minutes - 30)) + 5 * max(0, minutes - 90)


version, seed = input().split()
fast = {"a": fast_a, "b": fast_b, "c": fast_c, "d": fast_d}[version]
rng = random.Random(int(seed))

for minutes in [0, 31, 60]:
    if fast(minutes) != fee_by_minute(minutes):
        print("smallest failing ride:", minutes)
        break
else:
    print("agree")
