# Four versions of the same rule: free up to 30 minutes, then 100 cents
# plus 10 cents for each minute over 30. Only one of them is right.
def fee_a(minutes):
    return 0 if minutes <= 30 else 100 + 10 * (minutes - 30)


def fee_b(minutes):
    return 0 if minutes < 30 else 100 + 10 * (minutes - 30)


def fee_c(minutes):
    return 0 if minutes <= 30 else 100 + 10 * minutes


def fee_d(minutes):
    return 0 if minutes <= 31 else 100 + 10 * (minutes - 30)


versions = {"a": fee_a, "b": fee_b, "c": fee_c, "d": fee_d}
fee = versions[input()]

cases = [(10, 0)]  # add your cases: (minutes, expected cents)
ok = all(fee(minutes) == expected for minutes, expected in cases)
print("passes" if ok else "fails")
