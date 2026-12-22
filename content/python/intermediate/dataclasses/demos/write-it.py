from dataclasses import dataclass


@dataclass(order=True)
class Booking:
    day: int
    name: str
    bikes: int = 1


bookings = [Booking(3, "Mira"), Booking(1, "Jo", 4), Booking(1, "Ben")]
for booking in sorted(bookings):
    print(booking)
print(sum(b.bikes for b in bookings))
