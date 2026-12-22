# file: main.py
from prices import price_for

minutes = [int(text) for text in input().split()]
print("Sum:", sum(price_for(m) for m in minutes))
# file: prices.py
def price_for(minutes):
    return 100 + 15 * max(0, minutes - 30)


def main():
    print("Test of the prices")
    for m in [0, 30, 31, 90]:
        print(m, price_for(m))


if __name__ == "__main__":
    main()
