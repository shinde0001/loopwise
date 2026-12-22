def read_trips(count):
    trips = []
    for _ in range(count):
        name, minutes = input().split(";")
        trips.append((name, int(minutes)))
    return trips


def top_names(trips):
    ordered = sorted(trips, key=lambda trip: trip[1], reverse=True)
    return [name for name, minutes in ordered[:2]]


def total(trips):
    result = 0
    for i in range(len(trips)):
        result += int(trips[i][1])
    return result


trips = read_trips(int(input()))
print("longest:", ", ".join(top_names(trips)))
print("total:", total(trips))
