import sys

history = ["v1"]
for line in sys.stdin.read().splitlines():
    if line.startswith("promote"):
        history.append(line.split()[1])
    # A line `rollback` must remove the newest version, unless only one is left.
    print("live", history[-1])
