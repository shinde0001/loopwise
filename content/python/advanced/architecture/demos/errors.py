class NoBikeError(Exception):
    pass


def rent(free, station):
    if free[station] == 0:
        raise NoBikeError(station)
    free[station] -= 1


def handle_request(free, station):
    try:
        rent(free, station)
        return "200 bike reserved"
    except NoBikeError:
        return "409 no bike free at " + station


free = {"Park": 1}
print(handle_request(free, "Park"))
print(handle_request(free, "Park"))
