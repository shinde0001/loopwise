class TripError(Exception):
    pass


def read_minutes(text):
    try:
        return int(text)
    except ValueError as error:
        raise TripError(f"the minutes are not a number: {text}") from error


print(read_minutes("4x"))
