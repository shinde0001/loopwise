import sys


def read_trip(line):
    name, minutes = line.split(";")
    return name, int(minutes)


def read_day(lines):
    trips = []
    problems = []
    for number, line in enumerate(lines, start=1):
        try:
            trips.append(read_trip(line))
        except ValueError as error:
            problems.append(f"line {number}: {error}")
    return trips, problems


trips, problems = read_day(["Mira;42", "Jo;4x", "Ana", "Ben;8"])
for problem in problems:
    print("Skipped", problem)
print("Total:", sum([minutes for name, minutes in trips]))
print(f"{len(problems)} of {len(trips) + len(problems)} lines skipped")
if len(problems) > len(trips):
    print("Too many problems, please look at the data")
    sys.exit(1)
