def weekdays():
    days = ["Mon", "Tue", "Wed"]
    while True:
        for day in days:
            yield day


shifts = weekdays()
for name in ["Mira", "Jo", "Ben", "Ana", "Kim"]:
    print(name, next(shifts))
