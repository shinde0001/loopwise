def move_bike(free, start, end):
    free[start] = free[start] - 1
    if end not in free:
        raise ValueError(f"unknown station: {end}")
    free[end] = free[end] + 1


free = {"Park": 5, "Mill": 3}
try:
    move_bike(free, "Park", "Mil")
except ValueError as error:
    print("Refused:", error)
print(free)
