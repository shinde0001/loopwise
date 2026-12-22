class CodeError(Exception):
    pass


def read_code(text):
    parts = text.split("-")
    if len(parts) != 2:
        raise CodeError(f"one - expected: {text}")
    letters, number = parts
    try:
        stand = int(number)
    except ValueError as error:
        raise CodeError(f"not a number: {number}") from error
    if stand < 1:
        raise CodeError(f"no such stand: {stand}")
    return letters, stand


count = int(input())
for _ in range(count):
    try:
        letters, number = read_code(input())
    except CodeError as error:
        print("Refused:", error)
    else:
        print(f"Station {letters}, stand {number}")
