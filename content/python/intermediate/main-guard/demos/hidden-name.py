# file: main.py
import prices

print(prices.price_for(40))
# file: prices.py
def price_for(minutes):
    return 100 + 15 * max(0, minutes - free)


if __name__ == "__main__":
    free = 30
    print(price_for(40))
