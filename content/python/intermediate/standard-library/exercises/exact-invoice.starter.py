count = int(input())
total = 0.0
for _ in range(count):
    total = total + float(input())
tax = round(total * 0.05, 2)
print("Sum:", total)
print("Tax:", tax)
print("To pay:", total + tax)
