def day_ticket(rides: int) -> int:
    return min(rides * 150, 500)


def week_ticket(rides: int) -> int:
    return min(rides * 120, 2000)


rides = int(input())
print(day_ticket(rides))
print(week_ticket(rides))
