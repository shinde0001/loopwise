import functools


def logged(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        result = func(*args, **kwargs)
        print(f"{func.__name__}{args} gave {result}")
        return result

    return wrapper


@logged
def price(minutes):
    return minutes * 15


total = price(20) + price(4)
print("total", total)
print(price.__name__)
