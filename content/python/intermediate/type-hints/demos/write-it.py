def longest(trips: list[int]) -> int | None:
    if not trips:
        return None
    return max(trips)


for day in [[12, 48, 7], []]:
    best = longest(day)
    if best is None:
        print("no trips")
    else:
        print(f"longest: {best} minutes")
