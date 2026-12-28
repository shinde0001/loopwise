line = input().split()
days = int(line[0])
size = int(line[1])
steps = 0
left = days
while left > 0:
    steps += 1
    last = min(size, left)
    left -= size
print(f"Steps: {steps}")
print(f"Last batch holds {last}")
