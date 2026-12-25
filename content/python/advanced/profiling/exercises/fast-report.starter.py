def station_name(stations, number):
    for code, name in stations:
        if code == number:
            return name
    return "unknown"


def night_report(trips, stations):
    names = [station_name(stations, number) for number in trips]
    print("used:", len(set(names)))
    print("first:", names[0])
    print("last:", names[-1])


size, count = input().split()
stations = [(n, f"Station {n}") for n in range(int(size))]
trips = [(n * 7919) % int(size) for n in range(int(count))]
night_report(trips, stations)
