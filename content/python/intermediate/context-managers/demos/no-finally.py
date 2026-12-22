from contextlib import contextmanager


@contextmanager
def locked(station):
    print("lock", station)
    yield
    print("unlock", station)


try:
    with locked("Park"):
        int("seven")
except ValueError:
    print("count failed")
