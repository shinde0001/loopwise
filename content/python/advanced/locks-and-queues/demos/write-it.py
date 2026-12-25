import threading

bikes = {"Park": 2, "Harbour": 0}
lock = threading.Lock()
log = []


def move(source, target):
    with lock:
        if bikes[source] > 0:
            bikes[source] -= 1
            bikes[target] += 1
            log.append(f"{source} -> {target}")
        else:
            log.append(f"{source} is empty")


vans = [threading.Thread(target=move, args=("Park", "Harbour")) for _ in range(3)]
for van in vans:
    van.start()
for van in vans:
    van.join()
print(sorted(log))
print(bikes)
