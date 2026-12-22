import sys


def average(minutes):
    return sum(minutes) / len(minutes)


def main(args):
    if not args:
        print("Usage: average.py MINUTES ...")
        return 2
    minutes = [int(a) for a in args]
    print(f"{len(minutes)} trips, average {average(minutes):.1f}")
    return 0


if __name__ == "__main__":
    print("Exit code:", main(sys.argv[1:]))
    print("Exit code:", main(["25", "40", "70"]))
