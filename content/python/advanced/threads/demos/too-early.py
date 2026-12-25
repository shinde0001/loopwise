import threading
import time

answers = {}


def ask_weather(station):
    time.sleep(0.3)
    answers[station] = "dry"


workers = [threading.Thread(target=ask_weather, args=(s,)) for s in ["Harbour", "Park"]]
for worker in workers:
    worker.start()
print("before join:", sorted(answers))
for worker in workers:
    worker.join()
print("after join:", sorted(answers))
