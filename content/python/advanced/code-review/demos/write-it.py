def free_after(free, station, text):
    if station not in free:
        return "unknown station"
    try:
        count = int(text)
    except ValueError:
        return "not a number"
    if not 1 <= count <= free[station]:
        return "not possible"
    return free[station] - count


free = {"Park": 3}
for station, text in [("Park", "2"), ("Park", "3"), ("Park", "4"), ("Park", "0"), ("Moon", "1"), ("Park", "two")]:
    print(station, text, "->", free_after(free, station, text))
