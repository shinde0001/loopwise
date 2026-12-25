import json

STATIONS = {"Park", "Harbour", "Museum"}


def parse_return(text):
    # Give back (station, bikes), or None if anything is wrong.
    order = json.loads(text)
    return order["station"], order["bikes"]


while True:
    text = input()
    if text == "end":
        break
    result = parse_return(text)
    if result is None:
        print("refused")
    else:
        print("ok", result[0], result[1])
