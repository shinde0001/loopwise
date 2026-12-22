n = int(input())
pairs = [input().split(";") for _ in range(n)]
docks = {int(bike): int(dock) for bike, dock in pairs}

# Turn it around. Was anything lost?
print(docks)
