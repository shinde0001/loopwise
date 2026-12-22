# file: main.py
import station_report

# This file plays the terminal: the words of the input become the list args.
code = station_report.main(input().split())
print("Exit code:", code)
# file: station_report.py
import sys

TRIPS = [("Harbour", 25), ("Park", 40), ("Harbour", 70), ("Museum", 8), ("Harbour", 40)]


def main(args):
    return 0
