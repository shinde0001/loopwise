def blocks(minutes: int) -> int:
    """Started blocks of 15 minutes."""
    return (minutes + 14) // 15


def price(minutes: int) -> int:
    return 50 * blocks(minutes)


for _ in range(int(input())):
    print(price(int(input())))
