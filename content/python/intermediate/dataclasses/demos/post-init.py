from dataclasses import dataclass


@dataclass
class Trip:
    start: str
    minutes: int

    def __post_init__(self):
        if self.minutes < 0:
            raise ValueError("minutes below 0")

    @property
    def price(self):
        return self.minutes * 15


print(Trip("Park", 12).price)
try:
    Trip("Park", -5)
except ValueError as error:
    print(error)
