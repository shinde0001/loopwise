class Clock:
    def __init__(self, hour, minute):
        self.hour = hour
        self.minute = minute

    def __repr__(self):
        return f"Clock({self.hour}, {self.minute})"

    def __str__(self):
        return f"{self.hour:02}:{self.minute:02}"

    def __eq__(self, other):
        if not isinstance(other, Clock):
            return NotImplemented
        return (self.hour, self.minute) == (other.hour, other.minute)

    def __lt__(self, other):
        return (self.hour, self.minute) < (other.hour, other.minute)


starts = [Clock(17, 5), Clock(8, 30), Clock(8, 5)]
for start in sorted(starts):
    print(start)
print(min(starts) == Clock(8, 5))
print(starts)
