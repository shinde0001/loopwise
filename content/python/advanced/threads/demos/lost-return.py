import threading


def count_bikes(station):
    return 7


worker = threading.Thread(target=count_bikes, args=("Harbour",))
worker.start()
print(worker.join())
