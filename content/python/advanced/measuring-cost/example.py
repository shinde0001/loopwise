def find(trips, wanted):
    looks = 0
    for number in trips:
        looks += 1
        if number == wanted:
            return looks
    return looks


for size in [10, 1000, 100000]:
    trips = list(range(1, size + 1))
    best = find(trips, 1)
    worst = find(trips, size)
    missing = find(trips, 0)
    print(f"{size}: best {best}, worst {worst}, missing {missing}")
