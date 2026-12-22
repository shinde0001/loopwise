def make_button(station):
    def open_station():
        return f"opening {station}"

    return open_station


buttons = []
for name in ["Harbour", "Park", "Zoo"]:
    buttons.append(make_button(name))

for button in buttons:
    print(button())
