numbers = input().split()
wanted = input().strip()

looks = 0
found = False
for number in numbers:
    looks += 1
    if number == wanted:
        found = True
        break

if found:
    print(f"Found after {looks} looks")
else:
    print(f"Not found after {looks} looks")
