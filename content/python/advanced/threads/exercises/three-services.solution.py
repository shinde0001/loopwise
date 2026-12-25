import threading
import time


def bikes(station, report):
    time.sleep(0.2)  # The station sensor.
    report["bikes"] = len(station)


def weather(station, report):
    time.sleep(0.2)  # The weather office.
    report["weather"] = "wet" if "a" in station else "dry"


def price(station, report):
    time.sleep(0.2)  # The price service.
    report["price"] = 100 + 10 * len(station)


station = input()
report = {}
workers = [threading.Thread(target=f, args=(station, report)) for f in [bikes, weather, price]]
for worker in workers:
    worker.start()
for worker in workers:
    worker.join()
print(f"{station}: {report['bikes']} bikes, {report['weather']}, {report['price']} cents")
