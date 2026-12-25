import threading
import time

stations = ["Harbour", "Museum", "Park"]
answers = {}


def ask_weather(station):
    time.sleep(0.3)
    answers[station] = f"{station}: dry"


workers = [threading.Thread(target=ask_weather, args=(s,)) for s in stations]
start = time.monotonic()
for worker in workers:
    worker.start()
for worker in workers:
    worker.join()
took = time.monotonic() - start
for station in stations:
    print(answers[station])
print("faster than one after another:", took < 0.9)
