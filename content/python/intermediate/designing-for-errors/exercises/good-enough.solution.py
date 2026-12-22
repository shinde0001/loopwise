import sys


def read_all(count):
    good = []
    for _ in range(count):
        try:
            good.append(int(input()))
        except ValueError:
            continue
    return good


try:
    price = int(input())
except ValueError:
    print("The price is not a number.")
    sys.exit(1)

count = int(input())
good = read_all(count)
bad = count - len(good)
if bad * 2 > count:
    print(f"Too many bad lines: {bad} of {count}")
    sys.exit(1)
print(f"Cost: {sum(good) * price} cents")
print(f"Skipped: {bad}")
