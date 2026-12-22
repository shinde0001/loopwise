from contextlib import contextmanager


@contextmanager
def locked(station):
    print(f"lock {station}")
    try:
        yield station
    finally:
        print(f"unlock {station}")


with locked("Park") as name:
    print("counting at", name)

try:
    with locked("Zoo"):
        int("seven")
except ValueError:
    print("count failed")
