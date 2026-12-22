stations = ["Harbour", "Park"]
walker = iter(stations)
while True:
    try:
        station = next(walker)
    except StopIteration:
        break
    print(station)
print("done")
