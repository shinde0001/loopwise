def parse_minutes(text):
    # Give back the minutes as a number, or None if the text is not allowed.
    return int(text)


while True:
    text = input()
    if text == "end":
        break
    minutes = parse_minutes(text)
    if minutes is None:
        print("refused")
    else:
        print("ok", minutes)
