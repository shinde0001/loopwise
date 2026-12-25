from functools import lru_cache

calls = 0


@lru_cache(maxsize=None)
def route_cost(stop):
    global calls
    calls += 1
    if stop == 0:
        return 0
    return route_cost(stop - 1) + stop % 7 + 1


for stop in [10, 20, 15]:
    print("cost to stop", stop, "is", route_cost(stop))
print("calls:", calls)
