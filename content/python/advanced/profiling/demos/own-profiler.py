import sys

calls = {}


def watch(frame, event, arg):
    if event == "call":
        name = frame.f_code.co_name
        calls[name] = calls.get(name, 0) + 1


def fee(minutes):
    return 0 if minutes <= 30 else rate(minutes - 30)


def rate(extra):
    return 100 + 10 * extra


sys.setprofile(watch)
for minutes in [10, 40, 70]:
    fee(minutes)
sys.setprofile(None)
print(calls)
