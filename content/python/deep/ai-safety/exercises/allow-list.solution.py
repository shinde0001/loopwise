import sys

lines = sys.stdin.read().splitlines()
allowed = lines[0].split()
person = lines[1].split()
for action in lines[2:]:
    if action in person:
        print("ask a person:", action)
    elif action in allowed:
        print("do", action)
    else:
        print("blocked:", action)
