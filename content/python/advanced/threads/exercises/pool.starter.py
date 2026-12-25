import time
from concurrent.futures import ThreadPoolExecutor

BIKES = {"Harbour": 7, "Park": 4, "Museum": 0}


def count_bikes(station):
    time.sleep(0.1)  # The sensor at the station is slow.
    if station not in BIKES:
        raise KeyError(station)
    return BIKES[station]


names = input().split()
# Ask all stations with a pool of 4 threads. An unknown station prints "unknown".
for name in names:
    print(f"{name}: {count_bikes(name)}")
