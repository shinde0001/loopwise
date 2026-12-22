class Lock:
    max_tries = 3

    def __init__(self, code):
        self.code = code
        self.wrong = 0

    def is_blocked(self):
        return self.wrong >= self.max_tries

    def open_with(self, code):
        if self.is_blocked():
            raise ValueError("this lock is blocked")
        if code != self.code:
            self.wrong = self.wrong + 1
            return False
        self.wrong = 0
        return True


lock = Lock("4711")
for code in ["1234", "4711", "0000", "1111", "2222", "4711"]:
    try:
        print(code, lock.open_with(code))
    except ValueError as error:
        print(code, error)
