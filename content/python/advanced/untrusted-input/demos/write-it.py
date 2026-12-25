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


print(parse_return('{"station": "Park", "bikes": 3}'))
print(parse_return('{"station": "Park", "bikes": -40}'))
print(parse_return('{"station": "Park", "bikes": true}'))
print(parse_return('[1, 2, 3]'))
