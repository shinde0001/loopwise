def fee(minutes):
    if minutes <= 30:
        return 0
    price = 100 + 10 * (minutes - 30)
    if minutes > 120:
        price = price * 9 // 10
    return price


while True:
    text = input()
    if text == "end":
        break
    price = fee(int(text))
    if price == 0:
        print(text, "minutes: free")
    else:
        print(text, "minutes:", price, "cents")
