def night_report(trips, stations):
    name_of = dict(stations)
    names = [name_of.get(number, "unknown") for number in trips]
    print("used:", len(set(names)))
    print("first:", names[0])
    print("last:", names[-1])


size, count = input().split()
stations = [(n, f"Station {n}") for n in range(int(size))]
trips = [(n * 7919) % int(size) for n in range(int(count))]
night_report(trips, stations)
