import sys

words = sys.stdin.read().split()
limit = float(words[0])
window = int(words[1])
values = [float(w) for w in words[2:]]
found = False
for i in range(len(values)):
    # The average must use the last `window` values, ending at day i + 1.
    average = values[i]
    if average > limit:
        print("day", i + 1)
        found = True
if not found:
    print("no alarm")
