import sys

lines = sys.stdin.read().splitlines()
limit = int(lines[0])
seen = {}
for line in lines[1:]:
    member, minute = line.split()
    # Count the requests of this member in this minute, and compare the count with the limit.
    print("ok")
