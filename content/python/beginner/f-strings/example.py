customer = "Robin"
label = "Together"
bike = 7
price = 2.5

print(f"Hello {customer}! Bike {bike} is yours.")
print(f"One trip costs {price:.2f}, two trips cost {2 * price:.2f}.")
print()
print(f"{customer:<10}{price:>8.2f}")
print(f"{label:<10}{2 * price:>8.2f}")
