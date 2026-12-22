codes = {"Harbour": "HB", "Park": "PK", "Old Mill": "OM"}


def station_of(wanted):
    for name, code in codes.items():
        if code == wanted:
            return name
    return None


print(station_of("PK"))
print(station_of("XX"))
