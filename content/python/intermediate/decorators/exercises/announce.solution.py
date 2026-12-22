import functools


def logged(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        print("call", func.__name__)
        return func(*args, **kwargs)

    return wrapper


@logged
def price(minutes):
    return minutes * 15


@logged
def fee(days):
    return days * 500


for _ in range(int(input())):
    kind, text = input().split()
    if kind == "price":
        print(price(int(text)))
    else:
        print(fee(int(text)))
