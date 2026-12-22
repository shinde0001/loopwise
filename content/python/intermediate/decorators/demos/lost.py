def logged(func):
    def wrapper(*args, **kwargs):
        print("call", func.__name__)
        func(*args, **kwargs)

    return wrapper


@logged
def price(minutes):
    return minutes * 15


print(price(20))
