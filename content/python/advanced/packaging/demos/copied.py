# file: main.py
import fees

print("fees version:", fees.VERSION)
print("45 minutes cost", fees.fee(45))
# file: fees.py
VERSION = "1.0.0"


def fee(minutes):
    return 0 if minutes <= 30 else 100 + 5 * (minutes - 30)
