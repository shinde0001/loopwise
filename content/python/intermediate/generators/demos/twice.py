def stations():
    yield "Park"
    yield "Harbour"


names = stations()
print(list(names))
print(list(names))
print(list(stations()))
