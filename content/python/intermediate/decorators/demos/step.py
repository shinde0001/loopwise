def announce(func):
    def wrapper():
        print("before")
        func()
        print("after")

    return wrapper


def open_gate():
    print("gate opens")


open_gate = announce(open_gate)
open_gate()
