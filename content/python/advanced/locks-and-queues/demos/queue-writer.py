import queue
import threading

reports = queue.Queue()
totals = {}


def writer():
    while True:
        report = reports.get()
        if report is None:
            break
        station, trips = report
        totals[station] = totals.get(station, 0) + trips


def station(name, trip_counts):
    for trips in trip_counts:
        reports.put((name, trips))


the_writer = threading.Thread(target=writer)
the_writer.start()
stations = [
    threading.Thread(target=station, args=("Park", [3, 5, 2])),
    threading.Thread(target=station, args=("Harbour", [4, 4])),
]
for s in stations:
    s.start()
for s in stations:
    s.join()
reports.put(None)
the_writer.join()
for name in sorted(totals):
    print(name, totals[name])
