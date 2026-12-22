import sys


def longest(minutes):
    return max(minutes)


def main(args):
    minutes = [int(a) for a in args]
    print(f"The longest trip took {longest(minutes)} minutes.")
    return 0


if __name__ == "__main__":
    main(["25", "70", "40"])
    # On your own computer, this line would stand here instead:
    # sys.exit(main(sys.argv[1:]))
