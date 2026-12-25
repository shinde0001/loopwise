import cProfile
import pstats


def station_name(stations, number):
    for code, name in stations:
        if code == number:
            return name
    return "unknown"


def night_report(trips, stations):
    names = [station_name(stations, number) for number in trips]
    return len(set(names))


stations = [(n, f"Station {n}") for n in range(300)]
trips = [n % 300 for n in range(6000)]
profiler = cProfile.Profile()
profiler.enable()
print("stations used:", night_report(trips, stations))
profiler.disable()
calls = {}
for (file, line, name), row in pstats.Stats(profiler).stats.items():
    calls[name] = row[1]
print("night_report:", calls["night_report"], "call")
print("station_name:", calls["station_name"], "calls")
