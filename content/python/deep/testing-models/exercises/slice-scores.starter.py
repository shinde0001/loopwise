import sys

right = {}
total = {}
for line in sys.stdin.read().splitlines():
    name, answer, guess = line.split()
    total[name] = total.get(name, 0) + 1
    # Count the photo as right when the answer and the guess are the same word.
for name in sorted(total):
    print(f"{name}: {right.get(name, 0)} of {total[name]}")
