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
    # Take (position, text) jobs until None. Store the price, or "bad trip".
    pass


trips = input().split()
# Start 3 workers, put one job per trip and one None per worker, then join.
for position, text in enumerate(trips):
    print(f"{text}: {prices.get(position, 'not done')}")
