price = int(input())
count = int(input())
total = 0
for _ in range(count):
    total = total + int(input())
print(f"Cost: {total * price} cents")
