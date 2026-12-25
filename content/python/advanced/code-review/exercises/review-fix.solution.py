free = {"Park": 3, "Harbour": 1}


def book(station, text):
    if station not in free:
        return "unknown station"
    try:
        count = int(text)
    except ValueError:
        return "not a number"
    if count < 1:
        return "at least 1 bike"
    if count > free[station]:
        return "not enough bikes"
    free[station] -= count
    return f"booked {count}, {free[station]} left"


while True:
    line = input()
    if line == "end":
        break
    station, text = line.split()
    print(book(station, text))
