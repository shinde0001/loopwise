starts = ["Harbour", "Park", "Old Mill", "Harbour", "Park", "Harbour"]
harbour = 0
park = 0
station_road = 0

for name in starts:
    if name == "Harbour":
        harbour = harbour + 1
    elif name == "Park":
        park = park + 1
    elif name == "Station Road":
        station_road = station_road + 1

print("Harbour:", harbour)
print("Park:", park)
print("Station Road:", station_road)
