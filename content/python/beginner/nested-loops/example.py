print("minutes", end="")
for bikes in range(1, 4):
    print(f"{bikes:>7}", end="")
print()

for minutes in range(15, 61, 15):
    print(f"{minutes:>7}", end="")
    for bikes in range(1, 4):
        print(f"{minutes * bikes * 5:>7}", end="")
    print()
