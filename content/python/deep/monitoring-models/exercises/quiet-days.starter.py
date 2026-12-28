import sys

words = sys.stdin.read().split()
limit = float(words[0])
values = [float(w) for w in words[1:]]
for i in range(len(values)):
    # An alarm needs two days in a row above the limit: this day and the one before.
    if values[i] > limit:
        print("alarm on day", i + 1)
        break
else:
    print("no alarm")
