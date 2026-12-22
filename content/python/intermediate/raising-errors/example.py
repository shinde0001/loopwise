class TripError(Exception):
    pass


def read_trip(line):
    parts = line.split(";")
    if len(parts) != 2:
        raise TripError(f"expected name;minutes, got {line}")
    try:
        minutes = int(parts[1])
    except ValueError as error:
        raise TripError(f"not a whole number: {parts[1]}") from error
    if minutes < 1:
        raise TripError(f"a trip takes at least 1 minute, not {minutes}")
    return parts[0], minutes


for line in ["Mira;42", "Jo;4x", "Ana", "Ben;-8"]:
    try:
        name, minutes = read_trip(line)
    except TripError as error:
        print("Refused:", error)
    else:
        print(f"{name}: {minutes * 5} cents")
