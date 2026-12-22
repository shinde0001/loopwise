from dataclasses import dataclass


@dataclass
class Trip:
    start: str
    minutes: int


trip = Trip("Park", "12")
print(trip)
print(trip.minutes * 2)
