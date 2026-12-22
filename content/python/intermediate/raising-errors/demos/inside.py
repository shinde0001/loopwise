def price(minutes):
    if minutes < 1:
        raise ValueError(f"at least 1 minute, not {minutes}")
    return minutes * 5


def bill(name, minutes):
    cents = price(minutes)
    return f"{name}: {cents} cents"


for minutes in [20, -20]:
    try:
        print(bill("Mira", minutes))
    except ValueError as error:
        print("No bill:", error)
