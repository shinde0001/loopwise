for n in [10, 1000, 2000]:
    one_by_one = 0
    for i in range(n):
        one_by_one += 1

    halving = 0
    left = n
    while left > 1:
        left = left // 2
        halving += 1

    every_pair = 0
    for i in range(n):
        for j in range(i + 1, n):
            every_pair += 1

    print(n, one_by_one, halving, every_pair)
