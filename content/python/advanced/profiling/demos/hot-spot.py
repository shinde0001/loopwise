import cProfile
import pstats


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
profiler = cProfile.Profile()
profiler.enable()
night_report(trips, stations)
profiler.disable()
own_time = {}
for (file, line, name), row in pstats.Stats(profiler).stats.items():
    own_time[name] = row[2]
print("most own time:", max(own_time, key=own_time.get))
print("fee is not the problem:", own_time["fee"] * 3 < own_time["station_name"])
