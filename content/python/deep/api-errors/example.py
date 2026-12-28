def plan(status, attempt, retry_after=None):
    if status not in [429, 500, 504, 529]:
        return "give up"
    if attempt >= 4:
        return "give up"
    if retry_after is not None:
        return f"wait {retry_after} s"
    return f"wait {2 ** (attempt - 1)} s"


cases = [
    (529, 1, None),
    (529, 3, None),
    (429, 1, 20),
    (401, 1, None),
    (500, 4, None),
]
for status, attempt, retry_after in cases:
    print(status, "try", attempt, "->", plan(status, attempt, retry_after))
