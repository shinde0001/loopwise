# file: main.py
from fees import *

print(fee(45))
print("_rate" in dir())
# file: fees.py
__all__ = ["fee"]
__version__ = "1.4.2"


def _rate(extra_minutes):
    return 100 + 10 * extra_minutes


def fee(minutes):
    return 0 if minutes <= 30 else _rate(minutes - 30)
