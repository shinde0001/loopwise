DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def day_number(day, month):
    return sum(DAYS[:month - 1]) + day


print(day_number(3, 3) - day_number(27, 2))
