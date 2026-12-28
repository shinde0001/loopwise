import sys

history = ["v1"]
for line in sys.stdin.read().splitlines():
    if line.startswith("promote"):
        history.append(line.split()[1])
    elif len(history) > 1:
        history.pop()
    else:
        print("nothing to go back to")
        continue
    print("live", history[-1])
