import time

stations = ["Harbour", "Museum", "Park"]


def ask_weather(station):
    time.sleep(0.3)  # The weather service needs 0.3 seconds to answer.
    return f"{station}: dry"


start = time.monotonic()
for station in stations:
    print(ask_weather(station))
print("took at least 0.9 seconds:", time.monotonic() - start >= 0.9)
