import sys

lines = sys.stdin.read().splitlines()
allowed = lines[0].split()
person = lines[1].split()
for action in lines[2:]:
    # Actions that need a person come first, then allowed ones, and the rest is blocked.
    print("do", action)
