from contextlib import contextmanager


@contextmanager
def heading(title):
    print(f"== {title}")
    try:
        yield
    finally:
        print(f"== end of {title}")


with heading("Park"):
    with heading("bikes"):
        print(7)
