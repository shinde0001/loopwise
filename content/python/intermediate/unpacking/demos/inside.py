a = "Harbour"
b = "Park"
a, b = b, a

stops = ["Mill", "Market", "Pier"]
first, *rest = stops
rest.append("Zoo")

for old, new in zip(stops, rest):
    way = old + "-" + new
print(way, len(stops))
