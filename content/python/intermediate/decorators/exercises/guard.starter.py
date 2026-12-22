def guarded(func):
    return func


@guarded
def price(minutes):
    return minutes * 15


@guarded
def fee(days):
    return days * 500


for _ in range(int(input())):
    kind, text = input().split()
    function = price if kind == "price" else fee
    print(function(int(text)))
