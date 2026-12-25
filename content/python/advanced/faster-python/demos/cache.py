from functools import lru_cache

calls = 0


@lru_cache(maxsize=None)
def ways(n):
    global calls
    calls += 1
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)


print("ways(30):", ways(30))
print("calls:", calls)
print("ways(31):", ways(31))
print("calls:", calls)
