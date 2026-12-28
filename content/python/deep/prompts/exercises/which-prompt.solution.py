import sys

a_right = 0
b_right = 0
total = 0
broken = []
for line in sys.stdin.read().splitlines():
    expected, reply_a, reply_b = line.split(";")
    total += 1
    # Count which replies are exactly the expected label.
    if reply_a == expected:
        a_right += 1
    if reply_b == expected:
        b_right += 1
    if reply_a == expected and reply_b != expected:
        broken.append(total)

print(f"A: {a_right} of {total}")
print(f"B: {b_right} of {total}")
if broken:
    print("B broke cases:", *broken)
