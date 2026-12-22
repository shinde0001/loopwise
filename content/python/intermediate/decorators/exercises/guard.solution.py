import functools


def guarded(func):
    @functools.wraps(func)
    def wrapper(number):
        if number < 0:
            print("negative value for", func.__name__)
            return 0
        return func(number)

    return wrapper


@guarded
def price(minutes):
    return minutes * 15


@guarded
def fee(days):
    return days * 500


for _ in range(int(input())):
    kind, text = input().split()
    function = price if kind == "price" else fee
    print(function(int(text)))
