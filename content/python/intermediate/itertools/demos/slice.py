from itertools import chain, islice

days = [["a", "b", "c"], ["d", "e"]]
stream = chain.from_iterable(days)
print(list(islice(stream, 1, 4)))
print(list(stream))
