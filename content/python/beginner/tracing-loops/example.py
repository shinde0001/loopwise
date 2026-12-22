total = 0
price = 100

for day in range(1, 5):
    total += price
    price -= 20
    print(f"probe: day {day}, total {total}, price {price}")

print(f"Four days cost {total} cents")
