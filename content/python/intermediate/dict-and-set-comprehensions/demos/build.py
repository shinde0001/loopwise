stations = ["Harbour", "Park", "Zoo"]

print([len(station) for station in stations])
print({station: len(station) for station in stations})
print(sorted({len(station) for station in stations}))
