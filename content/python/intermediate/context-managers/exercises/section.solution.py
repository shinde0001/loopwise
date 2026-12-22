from contextlib import contextmanager


@contextmanager
def section(title):
    print("==", title)
    try:
        yield
    finally:
        print("== end")


for _ in range(int(input())):
    title, text = input().split()
    with section(title):
        print(text)
