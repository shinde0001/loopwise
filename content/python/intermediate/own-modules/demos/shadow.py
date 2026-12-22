# file: main.py
import statistics

minutes = [25, 40, 70]
print(statistics.mean(minutes))
# file: statistics.py
def day_report(minutes):
    return f"{len(minutes)} trips"
