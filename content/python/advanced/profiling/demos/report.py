def station_name(stations, number):
    for code, name in stations:
        if code == number:
            return name
    return "unknown"


def fee(minutes):
    return 0 if minutes <= 30 else 100 + 10 * (minutes - 30)


def night_report(trips, stations):
    names = set()
    total = 0
    for number, minutes in trips:
        names.add(station_name(stations, number))
        total += fee(minutes)
    return len(names), total


stations = [(n, f"Station {n}") for n in range(1000)]
trips = [(n % 1000, n % 90) for n in range(6000)]
print(night_report(trips, stations))
