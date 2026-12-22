FREE_MINUTES = 30
START_FEE_CENTS = 100
CENTS_PER_MINUTE = 10


def fee(minutes: int) -> int:
    """Return the price of one trip in cents."""
    if minutes <= FREE_MINUTES:
        return 0
    return START_FEE_CENTS + (minutes - FREE_MINUTES) * CENTS_PER_MINUTE


def total_fees(trips: list[tuple[str, int]]) -> int:
    """Return the sum of all prices in cents."""
    return sum(fee(minutes) for name, minutes in trips)


def paid_trips(trips: list[tuple[str, int]]) -> int:
    """Return how many trips cost money."""
    return sum(1 for name, minutes in trips if fee(minutes) > 0)


trips = [("Mira", 45), ("Jo", 20), ("Ben", 31)]
print(total_fees(trips))
print(paid_trips(trips))
