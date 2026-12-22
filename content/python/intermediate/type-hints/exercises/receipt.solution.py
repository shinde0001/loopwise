def receipt(name: str, minutes: int) -> str:
    cents = 100 + 10 * max(0, minutes - 30)
    return f"{name}: {cents} cents"


name = input()
minutes = int(input())
print(receipt(name, minutes))
