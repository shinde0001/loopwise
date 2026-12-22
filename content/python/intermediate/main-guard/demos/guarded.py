# file: main.py
from week_report import total

print("Invoice:", total([10, 20]))
# file: week_report.py
def total(minutes):
    return sum(minutes)


def main():
    print("Report of week 14")
    print("Total:", total([25, 40, 70]))


if __name__ == "__main__":
    main()
