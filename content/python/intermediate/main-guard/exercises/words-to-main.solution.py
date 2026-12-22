# file: main.py
import station_report

# This file plays the terminal: the words of the input become the list args.
code = station_report.main(input().split())
print("Exit code:", code)
# file: station_report.py
import sys

TRIPS = [("Harbour", 25), ("Park", 40), ("Harbour", 70), ("Museum", 8), ("Harbour", 40)]


def main(args):
    if len(args) != 2:
        print("Usage: station_report.py STATION MINUTES")
        return 2
    station, text = args
    try:
        smallest = int(text)
    except ValueError:
        print("MINUTES must be a number.")
        return 2
    found = [m for name, m in TRIPS if name == station and m >= smallest]
    print(f"{station}: {len(found)} trips")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
