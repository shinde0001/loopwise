import time
from concurrent.futures import ThreadPoolExecutor

BIKES = {"Harbour": 7, "Park": 4, "Museum": 0}


def count_bikes(station):
    time.sleep(0.1)  # The sensor at the station is slow.
    if station not in BIKES:
        raise KeyError(station)
    return BIKES[station]


names = input().split()
with ThreadPoolExecutor(max_workers=4) as pool:
    futures = [pool.submit(count_bikes, name) for name in names]
total = 0
for name, future in zip(names, futures):
    try:
        count = future.result()
    except KeyError:
        print(f"{name}: unknown")
    else:
        total += count
        print(f"{name}: {count}")
print("total:", total)
