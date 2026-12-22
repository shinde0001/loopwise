def label(station: str, bikes: int) -> str:
    return f"{station}: {bikes}"


hints = label.__annotations__
for name in hints:
    print(name, hints[name].__name__)
result = label(7, "Park")
print(result)
