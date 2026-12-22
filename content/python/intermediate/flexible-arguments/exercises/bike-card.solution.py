def card(number, **fields):
    print(f"Bike {number}")
    for key in sorted(fields):
        print(f"- {key}: {fields[key]}")


for _ in range(int(input())):
    number, *pairs = input().split()
    fields = {}
    for pair in pairs:
        key, value = pair.split("=")
        fields[key] = value
    card(number, **fields)
