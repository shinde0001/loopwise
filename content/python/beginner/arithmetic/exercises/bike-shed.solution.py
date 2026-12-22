number = int(input())

before = number - 1
rack = before // 8 + 1
place = before % 8 + 1

print(f"Rack {rack}, place {place}")
