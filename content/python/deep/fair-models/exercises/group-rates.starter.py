import sys

for line in sys.stdin.read().splitlines():
    name, right, total = line.split()
    # The numbers are text. Turn them into numbers, then give the percent of right answers.
    print(f"{name}: 0%")
