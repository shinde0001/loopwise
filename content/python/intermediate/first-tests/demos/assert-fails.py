def fee(minutes: int) -> int:
    if minutes < 30:
        return 0
    return 100 + 10 * (minutes - 30)


assert fee(10) == 0
print("10 minutes: fine")
assert fee(30) == 0, f"30 minutes should be free, got {fee(30)}"
print("30 minutes: fine")
