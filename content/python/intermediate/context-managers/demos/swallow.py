class Quiet:
    def __enter__(self):
        return self

    def __exit__(self, kind, error, traceback):
        return True


total = 0
with Quiet():
    total = total + int("5")
    total = total + int("x")
    total = total + int("7")
print("total", total)
