def cost_in_cents(minutes):
    """The first 30 minutes are free, then 10 cents for each started 10 minutes."""
    extra = max(0, minutes - 30)
    return 10 * ((extra + 9) // 10)


for minutes in [12, 30, 31, 40, 41, 95]:
    print(f"{minutes:3} minutes -> {cost_in_cents(minutes)} cents")
