class Row:
    def __init__(self, number):
        self.number = number

    def __del__(self):
        print("row", self.number, "freed")


row = Row(1)
row = Row(2)
print("two rows made")
del row
print("end")
