# file: main.py
import fees

print("fees", fees.__version__)
while True:
    text = input()
    if text == "end":
        break
    print(text, "minutes cost", fees.fee(int(text)))
# file: fees.py
__version__ = "1.4.2"


def fee(minutes):
    if minutes <= 30:
        return 0
    return 100 + 10 * (minutes - 30)
