def total(*numbers):
    return sum(numbers)


for _ in range(int(input())):
    numbers = []
    for part in input().split():
        numbers.append(int(part))
    print(total(*numbers))
