line = input().split()
first = float(line[0])
last = float(line[-1])
if last > first:
    print("Growing: the rate is too big")
elif last < first:
    print("Falling: keep going")
else:
    print("Not moving")
