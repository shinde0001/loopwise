n = int(input())
riders = {}

for i in range(n):
    parts = input().split(";")
    bike = parts[1]
    if parts[0] == "out":
        riders[bike] = parts[2]
    elif bike in riders:
        del riders[bike]

if len(riders) == 0:
    print("All bikes are back.")
for bike, name in riders.items():
    print(f"{bike}: {name}")
