def price_for(minutes: int, member: bool = False) -> int:
    cents = 100 + 10 * max(0, minutes - 30)
    if member:
        cents = cents // 2
    return cents


def find_station(code: str, names: dict[str, str]) -> str | None:
    return names.get(code)


names = {"HB": "Harbour", "PK": "Park"}
print(price_for(45))
print(price_for(45, member=True))
for code in ["PK", "XX"]:
    name = find_station(code, names)
    if name is None:
        print(code, "is unknown")
    else:
        print(name.upper())
print(price_for(40.5))
