# file: main.py
__version__ = "1.4.2"


def fee(minutes):
    if minutes <= 30:
        return 0
    return 100 + 10 * (minutes - 30)


print("fees", __version__)
while True:
    text = input()
    if text == "end":
        break
    print(text, "minutes cost", fee(int(text)))
