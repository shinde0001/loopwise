def parse_minutes(text):
    try:
        minutes = int(text)
    except ValueError:
        return None
    if not 1 <= minutes <= 1440:
        return None
    return minutes


while True:
    text = input()
    if text == "end":
        break
    minutes = parse_minutes(text)
    if minutes is None:
        print("refused")
    else:
        print("ok", minutes)
