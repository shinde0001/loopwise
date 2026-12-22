CENTS_PER_RIDE = 150
DAY_CAP_CENTS = 500
WEEK_CAP_CENTS = 2000


def day_ticket(rides: int) -> int:
    return min(rides * CENTS_PER_RIDE, DAY_CAP_CENTS)


def week_ticket(rides: int) -> int:
    return min(rides * CENTS_PER_RIDE, WEEK_CAP_CENTS)


rides = int(input())
print(day_ticket(rides))
print(week_ticket(rides))
