import threading

BIKES = {"Harbour": 7, "Park": 4}


def count_bikes(station):
    print(station, BIKES[station])


workers = [threading.Thread(target=count_bikes, args=(s,)) for s in ["Harbour", "Atlantis"]]
for worker in workers:
    worker.start()
for worker in workers:
    worker.join()
print("the main program goes on")
