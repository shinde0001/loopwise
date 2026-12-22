stations = ["Harbour", "Park", "Old Mill", "Market"]
free = [4, 0, 7, 2]

low = [station for station, n in zip(stations, free) if n < 3]
print("Low:", ", ".join(low))

labels = [f"{station}: {n}" for station, n in zip(stations, free)]
print("\n".join(labels))
