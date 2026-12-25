import queue
import threading
import time

jobs = queue.Queue()
prices = {}
prices_lock = threading.Lock()


def price(minutes):
    time.sleep(0.05)  # The price service takes a moment.
    return 50 + 2 * minutes


def worker():
    while True:
        job = jobs.get()
        if job is None:
            break
        position, text = job
        result = price(int(text)) if text.isdigit() else "bad trip"
        with prices_lock:
            prices[position] = result


trips = input().split()
helpers = [threading.Thread(target=worker) for _ in range(3)]
for helper in helpers:
    helper.start()
for job in enumerate(trips):
    jobs.put(job)
for _ in helpers:
    jobs.put(None)
for helper in helpers:
    helper.join()
for position, text in enumerate(trips):
    print(f"{text}: {prices.get(position, 'not done')}")
