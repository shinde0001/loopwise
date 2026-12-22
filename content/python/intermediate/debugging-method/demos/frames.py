def cents(text: str) -> int:
    return int(text)


def price_of(row: list[str]) -> int:
    return cents(row[1])


def total(rows: list[list[str]]) -> int:
    return sum(price_of(row) for row in rows)


print(total([["Mira", "250"], ["Jo", "1,50"]]))
