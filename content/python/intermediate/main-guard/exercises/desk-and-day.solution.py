# file: main.py
import desk

count = int(input())
total = 0
for _ in range(count):
    total += desk.price_for(int(input()))
print(f"Day: {total} cents")
# file: desk.py
def price_for(minutes):
    if minutes <= 30:
        return 100
    return 100 + 15 * (minutes - 30)


def main():
    minutes = int(input())
    print(f"Please pay {price_for(minutes)} cents.")


if __name__ == "__main__":
    main()
