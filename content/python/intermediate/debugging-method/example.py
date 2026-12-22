def minutes_of(line: str) -> int:
    parts = line.split(";")
    return int(parts[1])


def station_average(lines: list[str]) -> float:
    total = 0
    for line in lines:
        total += minutes_of(line)
    if not lines:
        return 0.0
    return total / len(lines)


def report(days: dict[str, list[str]]) -> None:
    for name, lines in days.items():
        print(name, station_average(lines))


report({"Park": ["a;10", "b;20"], "Pier": []})
