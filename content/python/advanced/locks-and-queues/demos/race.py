import threading
import time

bikes = {"Park": 1}
hired_by = []


def hire(partner):
    if bikes["Park"] > 0:
        time.sleep(0.01)  # Writing the booking takes a moment.
        bikes["Park"] -= 1
        hired_by.append(partner)


desks = [threading.Thread(target=hire, args=(p,)) for p in ["Hotel", "Tours"]]
for desk in desks:
    desk.start()
for desk in desks:
    desk.join()
print("hired:", len(hired_by))
print("bikes left at Park:", bikes["Park"])
