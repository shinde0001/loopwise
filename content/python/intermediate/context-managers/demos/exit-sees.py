class Watch:
    def __enter__(self):
        return self

    def __exit__(self, kind, error, traceback):
        print("exit got:", error)
        return False


try:
    with Watch():
        print("fine")
    with Watch():
        int("seven")
except ValueError:
    print("caught outside")
