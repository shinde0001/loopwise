import functools


def counted(func):
    calls = 0

    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        nonlocal calls
        calls += 1
        print(f"call {calls} of {func.__name__}")
        return func(*args, **kwargs)

    return wrapper


@counted
def price(minutes):
    return minutes * 15


print(price(20))
print(price(minutes=2))
