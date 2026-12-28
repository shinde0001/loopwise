count = int(input())
limits = []
for _ in range(count):
    name, low, high = input().split()
    limits.append((name, low, high))

member = {}
for pair in input().split():
    name, value = pair.split("=")
    member[name] = float(value)

problems = 0
for name, low, high in limits:
    if name not in member:
        print(name + ": missing")
        problems += 1
    elif member[name] < float(low) or member[name] > float(high):
        print(name + ": outside " + low + "-" + high)
        problems += 1
if problems == 0:
    print("All fine")
