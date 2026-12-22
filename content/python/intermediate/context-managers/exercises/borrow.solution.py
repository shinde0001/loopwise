from contextlib import contextmanager


out = set()


@contextmanager
def borrowed(bike):
    out.add(bike)
    try:
        yield
    finally:
        out.remove(bike)


for _ in range(int(input())):
    bike, text = input().split()
    try:
        with borrowed(bike):
            print(bike, "rode", int(text))
    except ValueError:
        print(bike, "bad distance")
    print("out:", len(out))
