credit = int(input())
found = 0

for small in range(credit // 300 + 1):
    for large in range(credit // 500 + 1):
        if small * 300 + large * 500 == credit:
            print(f"{small} small, {large} large")
            found += 1

if found == 0:
    print("Not possible")
