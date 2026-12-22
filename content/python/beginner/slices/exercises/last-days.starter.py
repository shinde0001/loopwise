count = int(input())
totals = []
for number in range(count):
    totals.append(int(input()))
days = int(input())

last = totals[-days:]
print(last)
print(f"Together: {sum(last)}")
