STATIONS = {"Park", "Harbour", "Museum"}


def parse_order(text):
    if len(text) > 40:
        raise ValueError("too long")
    parts = text.split()
    if len(parts) != 2:
        raise ValueError("expected a station and a number")
    station, count_text = parts
    if station not in STATIONS:
        raise ValueError("unknown station")
    count = int(count_text)
    if not 1 <= count <= 20:
        raise ValueError("count must be 1 to 20")
    return station, count


for text in ["Park 3", "Park -40", "Moon 2", "Park 3 bikes", "Harbour 2.5"]:
    try:
        print(parse_order(text))
    except ValueError as error:
        print("refused:", error)
