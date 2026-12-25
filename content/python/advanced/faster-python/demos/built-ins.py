import timeit

minutes = list(range(200_000))


def by_hand():
    total = 0
    for m in minutes:
        total += m
    return total


def built_in():
    return sum(minutes)


print("same result:", by_hand() == built_in())
hand_time = min(timeit.repeat(by_hand, number=5, repeat=3))
sum_time = min(timeit.repeat(built_in, number=5, repeat=3))
print("sum was faster:", sum_time < hand_time)
