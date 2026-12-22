class Batch:
    def __init__(self):
        self.items = []

    def __enter__(self):
        return self

    def __exit__(self, kind, error, traceback):
        if error is None:
            print("saved", sum(self.items))
        else:
            print("nothing saved")
        return False


try:
    with Batch() as batch:
        for text in input().split():
            batch.items.append(int(text))
except ValueError:
    print("bad input")
