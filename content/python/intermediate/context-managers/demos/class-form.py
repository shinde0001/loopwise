class Locked:
    def __init__(self, station):
        self.station = station

    def __enter__(self):
        print("lock", self.station)
        return self

    def __exit__(self, kind, error, traceback):
        print("unlock", self.station)
        return False


with Locked("Park") as lock:
    print("counting at", lock.station)
