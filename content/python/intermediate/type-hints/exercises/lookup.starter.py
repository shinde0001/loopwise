def station_name(code):
    names = {"HB": "Harbour", "PK": "Park", "ST": "Station"}
    return names.get(code)


for _ in range(int(input())):
    code = input()
    print(station_name(code).upper())
