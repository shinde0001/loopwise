import sys

right = {}
total = {}
for line in sys.stdin.read().splitlines():
    name, answer, guess = line.split()
    total[name] = total.get(name, 0) + 1
    right[name] = right.get(name, 0) + (answer == guess)
for name in sorted(total):
    print(f"{name}: {right[name]} of {total[name]}")
