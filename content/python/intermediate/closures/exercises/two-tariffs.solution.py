def make_price(per_minute):
    def price(minutes):
        return minutes * per_minute

    return price


member = make_price(10)
visitor = make_price(15)
tariffs = {"member": member, "visitor": visitor}

for _ in range(int(input())):
    kind, text = input().split()
    minutes = int(text)
    if kind in tariffs:
        print(tariffs[kind](minutes))
    else:
        print("unknown")
