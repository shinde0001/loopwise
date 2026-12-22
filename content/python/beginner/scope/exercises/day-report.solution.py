RATE = 15
UNLOCK = 100


def trip_price(minutes):
    return UNLOCK + minutes * RATE


def longer(first, second):
    if first > second:
        return first
    return second


trips = int(input())
total = 0
longest = 0
for trip in range(trips):
    minutes = int(input())
    total += trip_price(minutes)
    longest = longer(longest, minutes)
print("Total:", total)
print("Longest:", longest)
