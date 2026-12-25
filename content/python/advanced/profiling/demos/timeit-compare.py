import timeit

cards = list(range(100_000))
blocked_list = cards
blocked_set = set(cards)

list_time = timeit.timeit(lambda: -1 in blocked_list, number=100)
set_time = timeit.timeit(lambda: -1 in blocked_set, number=100)
print("the set was faster:", set_time < list_time)
print("more than 100 times faster:", set_time * 100 < list_time)
