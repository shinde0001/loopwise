sizes = [60, 95, 130, 105, 170]
prices = [150, 240, 330, 260, 390]
new_size = 100
k = 3

gaps = sorted((abs(size - new_size), price) for size, price in zip(sizes, prices))
print("nearest houses (gap, price):", gaps[:k])
total = 0
for gap, price in gaps[:k]:
    total = total + price
print("average price of the nearest", k, ":", round(total / k, 1))
