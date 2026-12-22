def parse_line(line):
    station, minutes = line.split(";")
    return station, int(minutes)


def totals(lines):
    result = {}
    for line in lines:
        station, minutes = parse_line(line)
        result[station] = result.get(station, 0) + minutes
    return result


lines = [input() for _ in range(int(input()))]
for station, minutes in sorted(totals(lines).items()):
    print(station, minutes)
