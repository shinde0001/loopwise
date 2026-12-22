def read_trips(count: int) -> list[tuple[str, int]]:
    """Read lines of the form station;minutes."""
    trips = []
    for _ in range(count):
        station, minutes = input().split(";")
        trips.append((station, int(minutes)))
    return trips


def totals(trips: list[tuple[str, int]]) -> dict[str, int]:
    """Return the minutes per station."""
    result: dict[str, int] = {}
    for station, minutes in trips:
        result[station] = result.get(station, 0) + minutes
    return result


def print_report(result: dict[str, int]) -> None:
    """Print one line per station, the busiest first."""
    for station, minutes in sorted(result.items(), key=lambda item: (-item[1], item[0])):
        print(f"{station} {minutes}")


print_report(totals(read_trips(int(input()))))
