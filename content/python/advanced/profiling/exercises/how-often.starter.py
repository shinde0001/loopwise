import cProfile
import pstats


def ways(n):
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)


n = int(input())
print("ways:", ways(n))
print("calls:", 0)
