import sys

stop = False
for line in sys.stdin.read().splitlines():
    name, old_right, new_right, total, old_bad, new_bad = line.split()
    lost = int(old_right) - int(new_right)
    if lost > 2 or int(new_bad) > int(old_bad):
        print(name, "block")
        stop = True
    else:
        print(name, "ok")
print("stop" if stop else "release")
