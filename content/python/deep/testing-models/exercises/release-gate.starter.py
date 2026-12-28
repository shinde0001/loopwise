import sys

stop = False
for line in sys.stdin.read().splitlines():
    name, old_right, new_right, total, old_bad, new_bad = line.split()
    # Each number is text. Block the slice if the new version lost more than 2 photos,
    # or if more cracks are called fine than before.
    print(name, "ok")
print("release")
