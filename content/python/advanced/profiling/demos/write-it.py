import cProfile
import pstats


def ways(n):
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)


profiler = cProfile.Profile()
profiler.enable()
answer = ways(12)
profiler.disable()
print("ways:", answer)
for (file, line, name), row in pstats.Stats(profiler).stats.items():
    if name == "ways":
        print("calls of ways:", row[1])
