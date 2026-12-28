import sys

words = sys.stdin.read().split()
limit = float(words[0])
values = [float(w) for w in words[1:]]
for i in range(1, len(values)):
    if values[i - 1] > limit and values[i] > limit:
        print("alarm on day", i + 1)
        break
else:
    print("no alarm")
