def card(number):
    print(f"Bike {number}")


for _ in range(int(input())):
    number, *pairs = input().split()
    fields = {}
    for pair in pairs:
        key, value = pair.split("=")
        fields[key] = value
    card(number)
