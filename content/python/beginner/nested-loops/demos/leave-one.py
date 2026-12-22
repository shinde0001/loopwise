for station in range(1, 4):
    for stand in range(1, 100):
        if stand == 3:
            break
        print(f"{station}-{stand}", end=" ")
    print()
