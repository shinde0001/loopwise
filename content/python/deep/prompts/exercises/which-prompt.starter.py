import sys

a_right = 0
b_right = 0
total = 0
for line in sys.stdin.read().splitlines():
    expected, reply_a, reply_b = line.split(";")
    total += 1
    # Count which replies are exactly the expected label.

print(f"A: {a_right} of {total}")
print(f"B: {b_right} of {total}")
