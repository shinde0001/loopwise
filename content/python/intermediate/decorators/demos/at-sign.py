def announce(func):
    def wrapper():
        print("before")
        func()
        print("after")

    return wrapper


@announce
def open_gate():
    print("gate opens")


print("defined")
open_gate()
