import functools


def retry(times):
    def decorate(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times):
                try:
                    return func(*args, **kwargs)
                except ValueError:
                    print("try again", attempt)
            return func(*args, **kwargs)

        return wrapper

    return decorate


@retry(3)
def read_count():
    return int(input())


try:
    count = read_count()
    print("count", count)
except ValueError:
    print("giving up")
