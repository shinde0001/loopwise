import tracemalloc


class Plain:
    def __init__(self, station, minutes):
        self.station = station
        self.minutes = minutes


class Slim:
    __slots__ = ("station", "minutes")

    def __init__(self, station, minutes):
        self.station = station
        self.minutes = minutes


def peak_of(kind):
    tracemalloc.start()
    rows = [kind(n % 12, n % 90) for n in range(20_000)]
    peak = tracemalloc.get_traced_memory()[1]
    tracemalloc.stop()
    return len(rows), peak


plain_count, plain_peak = peak_of(Plain)
slim_count, slim_peak = peak_of(Slim)
print(plain_count == slim_count)
print("slots need less memory:", slim_peak < plain_peak)
print("less than two thirds:", slim_peak * 3 < plain_peak * 2)
