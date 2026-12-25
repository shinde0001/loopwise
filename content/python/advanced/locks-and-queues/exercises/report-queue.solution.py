import queue
import threading

reports = queue.Queue()
totals = {}


def writer():
    while True:
        report = reports.get()
        if report is None:
            break
        name, trips = report
        totals[name] = totals.get(name, 0) + trips


def station(name, trip_counts):
    for trips in trip_counts:
        reports.put((name, trips))


the_writer = threading.Thread(target=writer)
the_writer.start()
stations = []
while True:
    line = input()
    if line == "end":
        break
    name, *counts = line.split()
    stations.append(threading.Thread(target=station, args=(name, [int(c) for c in counts])))
for s in stations:
    s.start()
for s in stations:
    s.join()
reports.put(None)
the_writer.join()
for name in sorted(totals):
    print(name, totals[name])
