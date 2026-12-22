stations = ["Harbour", "Park", "Old Mill", "Market"]
counts = [36, 15, 52]    # the device at Park sent nothing

for station, count in zip(stations, counts, strict=True):
    print(station, count)
