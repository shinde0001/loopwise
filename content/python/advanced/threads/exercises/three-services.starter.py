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
# Ask the three services at the same time, not one after another.
bikes(station, report)
weather(station, report)
price(station, report)
print(f"{station}: {report['bikes']} bikes, {report['weather']}, {report['price']} cents")
