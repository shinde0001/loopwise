import sys

words = sys.stdin.read().split()
limit = float(words[0])
window = int(words[1])
values = [float(w) for w in words[2:]]
found = False
for i in range(window - 1, len(values)):
    average = sum(values[i - window + 1:i + 1]) / window
    if average > limit:
        print("day", i + 1)
        found = True
if not found:
    print("no alarm")
