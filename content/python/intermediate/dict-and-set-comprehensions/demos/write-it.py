free = {"Harbour": 4, "Park": 0, "Old Mill": 7, "Market": 2}
places = {"Harbour": 10, "Park": 6, "Old Mill": 8, "Market": 6}

gaps = {station: places[station] - number for station, number in free.items()}
print(gaps)

empty = {station for station, number in free.items() if number == 0}
print(sorted(empty))
