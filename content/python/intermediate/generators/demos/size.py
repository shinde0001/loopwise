import sys


def numbers(n):
    for i in range(n):
        yield i


small = numbers(10)
large = numbers(1000000)
print(sys.getsizeof(small) == sys.getsizeof(large))
print(sys.getsizeof(list(range(1000000))) > 1000000)
