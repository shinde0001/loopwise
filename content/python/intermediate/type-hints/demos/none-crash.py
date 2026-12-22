def find_station(code: str) -> str | None:
    names = {"HB": "Harbour"}
    return names.get(code)


print(find_station("XX").upper())
