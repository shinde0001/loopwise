trips = [[12, 9, 30], [20, 25, 18]]

for row in trips:
    for number in row:
        print(f"{number:>4}", end="")
    print()
