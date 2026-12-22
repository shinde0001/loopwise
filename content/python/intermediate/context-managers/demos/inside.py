class Door:
    def __enter__(self):
        self.state = "open"
        return self

    def __exit__(self, kind, error, traceback):
        self.state = "closed"
        return False


with Door() as door:
    seen = door.state

after = door.state
