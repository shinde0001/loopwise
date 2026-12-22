def parse_line(line: str) -> tuple[str, int] | None:
    parts = line.split(";")
    if len(parts) != 2 or not parts[1].isdigit():
        return None
    return parts[0], int(parts[1])


def totals(lines: list[str]) -> dict[str, int]:
    result: dict[str, int] = {}
    for line in lines:
        trip = parse_line(line)
        if trip is None:
            continue
        station, minutes = trip
        result[station] = result.get(station, 0) + minutes
    return result


lines = [input() for _ in range(int(input()))]
for station, minutes in sorted(totals(lines).items()):
    print(station, minutes)
