import json

STATIONS = {"Park", "Harbour", "Museum"}


def parse_return(text):
    if len(text) > 200:
        return None
    try:
        order = json.loads(text)
    except ValueError:
        return None
    if not isinstance(order, dict) or set(order) != {"station", "bikes"}:
        return None
    bikes = order["bikes"]
    if type(bikes) is not int or not 1 <= bikes <= 20:
        return None
    if not isinstance(order["station"], str) or order["station"] not in STATIONS:
        return None
    return order["station"], bikes


while True:
    text = input()
    if text == "end":
        break
    result = parse_return(text)
    if result is None:
        print("refused")
    else:
        print("ok", result[0], result[1])
