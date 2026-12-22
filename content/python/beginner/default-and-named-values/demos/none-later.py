def print_slip(minutes, price=None):
    if price is None:
        price = 100 + minutes * 15
    print(minutes, "minutes,", price, "cents")


print_slip(20)
print_slip(20, price=300)
print_slip(20, price=0)
