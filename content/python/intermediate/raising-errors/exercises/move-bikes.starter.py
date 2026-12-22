class MoveError(Exception):
    pass


def move_bike(free, start, end):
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
