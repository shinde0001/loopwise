buttons = []
for station in ["Harbour", "Park", "Zoo"]:
    def open_station():
        return f"opening {station}"

    buttons.append(open_station)

for button in buttons:
    print(button())
