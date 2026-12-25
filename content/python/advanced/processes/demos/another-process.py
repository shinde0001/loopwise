import os
from multiprocessing import Pool


def where(station):
    return station, os.getpid()


if __name__ == "__main__":
    me = os.getpid()
    with Pool(2) as pool:
        for station, pid in pool.map(where, ["Harbour", "Park", "Lake"]):
            print(station, "ran in another process:", pid != me)
