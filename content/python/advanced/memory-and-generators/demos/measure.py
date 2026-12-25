import tracemalloc

tracemalloc.start()
numbers = list(range(100_000))
current, peak = tracemalloc.get_traced_memory()
print("the list needs more than 2 MB:", current > 2_000_000)
del numbers
current, peak = tracemalloc.get_traced_memory()
print("after del, almost nothing:", current < 100_000)
print("the peak remembers the list:", peak > 2_000_000)
tracemalloc.stop()
