stands = int(input())
found = 0

for stand in range(1, stands + 1):
    answer = input().strip()
    if answer == "bike":
        found = stand
        break

if found == 0:
    print("No bike here")
else:
    print(f"Take the bike at stand {found}")
