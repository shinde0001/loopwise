def total(a, b):
    return a + b


for _ in range(int(input())):
    numbers = []
    for part in input().split():
        numbers.append(int(part))
    print(total(numbers[0], numbers[1]))
