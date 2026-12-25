import threading
import time

BIKES = {"Harbour": 7, "Park": 4, "Museum": 0}
counts = {}


def count_bikes(station):
    time.sleep(0.1)  # The sensor at the station is slow.
    counts[station] = BIKES.get(station, 0)


names = input().split()
workers = [threading.Thread(target=count_bikes, args=(n,)) for n in names]
for worker in workers:
    worker.start()
for worker in workers:
    worker.join()
for name in names:
    print(f"{name}: {counts.get(name, 'no answer yet')}")
