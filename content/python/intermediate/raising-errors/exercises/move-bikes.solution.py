class MoveError(Exception):
    pass


def move_bike(free, start, end):
    for station in (start, end):
        if station not in free:
            raise MoveError(f"unknown station {station}")
    if free[start] == 0:
        raise MoveError(f"no bike at {start}")
    if free[end] == 10:
        raise MoveError(f"no place at {end}")
    free[start] = free[start] - 1
    free[end] = free[end] + 1


free = {"Harbour": 2, "Park": 0, "Mill": 10}
count = int(input())
for _ in range(count):
    start, end = input().split(";")
    try:
        move_bike(free, start, end)
    except MoveError as error:
        print("Refused:", error)
    else:
        print("Moved")
print(free)
