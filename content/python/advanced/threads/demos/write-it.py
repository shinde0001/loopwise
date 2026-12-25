import threading
import time


def count_bikes(station, results):
    time.sleep(0.2)  # The sensor at the station is slow.
    results[station] = len(station)


results = {}
names = ["Harbour", "Park", "Old Mill"]
workers = []
for name in names:
    worker = threading.Thread(target=count_bikes, args=(name, results))
    workers.append(worker)
    worker.start()
for worker in workers:
    worker.join()
for name in names:
    print(name, results[name])
