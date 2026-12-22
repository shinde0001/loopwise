free = {"Harbour": 4, "Park": 0, "Old Mill": 7, "Market": 2}

low = {station: number for station, number in free.items() if number < 3}
after_van = {station: number + 5 for station, number in low.items()}

print(low)
print(after_van)
