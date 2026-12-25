import threading
import time

words = input().split()
bikes = int(words[0])
partners = words[1:]
hired_by = []
lock = threading.Lock()


def hire(partner):
    global bikes
    with lock:
        if bikes > 0:
            time.sleep(0.01)  # Writing the booking takes a moment.
            bikes -= 1
            hired_by.append(partner)


desks = [threading.Thread(target=hire, args=(p,)) for p in partners]
for desk in desks:
    desk.start()
for desk in desks:
    desk.join()
print("hired:", len(hired_by))
print("refused:", len(partners) - len(hired_by))
print("left:", bikes)
