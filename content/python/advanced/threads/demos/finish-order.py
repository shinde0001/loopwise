import threading
import time

finished = []


def ask(station, seconds):
    time.sleep(seconds)
    finished.append(station)


workers = [
    threading.Thread(target=ask, args=("Harbour", 0.45)),
    threading.Thread(target=ask, args=("Museum", 0.05)),
    threading.Thread(target=ask, args=("Park", 0.25)),
]
for worker in workers:
    worker.start()
for worker in workers:
    worker.join()
print("started: Harbour, Museum, Park")
print("finished:", ", ".join(finished))
