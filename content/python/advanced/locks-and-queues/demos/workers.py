import queue
import threading
import time

jobs = queue.Queue()
done = {}
done_lock = threading.Lock()


def worker():
    while True:
        station = jobs.get()
        if station is None:
            break
        time.sleep(0.1)  # Asking the station takes a moment.
        with done_lock:
            done[station] = len(station)


helpers = [threading.Thread(target=worker) for _ in range(3)]
for h in helpers:
    h.start()
stations = ["Harbour", "Park", "Museum", "Square", "Lake", "Old Mill"]
for s in stations:
    jobs.put(s)
for _ in helpers:
    jobs.put(None)
for h in helpers:
    h.join()
for s in stations:
    print(s, done[s])
