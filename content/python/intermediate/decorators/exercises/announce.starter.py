def logged(func):
    return func


@logged
def price(minutes):
    return minutes * 15


@logged
def fee(days):
    return days * 500


for _ in range(int(input())):
    kind, text = input().split()
    if kind == "price":
        print(price(int(text)))
    else:
        print(fee(int(text)))
