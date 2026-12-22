class CodeError(Exception):
    pass


def read_code(text):
    letters, number = text.split("-")
    return letters, int(number)


count = int(input())
for _ in range(count):
    try:
        letters, number = read_code(input())
    except CodeError as error:
        print("Refused:", error)
    else:
        print(f"Station {letters}, stand {number}")
