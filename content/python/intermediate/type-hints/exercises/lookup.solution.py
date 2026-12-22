def station_name(code: str) -> str | None:
    names = {"HB": "Harbour", "PK": "Park", "ST": "Station"}
    return names.get(code)


for _ in range(int(input())):
    code = input()
    name = station_name(code)
    if name is None:
        print(f"unknown code: {code}")
    else:
        print(name.upper())
