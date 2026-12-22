def twice(func):
    def wrapper(number):
        first = func(number)
        second = func(first)
        return second

    return wrapper


@twice
def add_five(number):
    return number + 5


result = add_five(1)
