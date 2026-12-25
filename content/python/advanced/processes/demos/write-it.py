from multiprocessing import Pool


def longest(trips):
    return max(trips)


def chunks(items, size):
    return [items[i:i + size] for i in range(0, len(items), size)]


if __name__ == "__main__":
    trips = [12, 45, 8, 90, 33, 61, 70, 5, 88, 14]
    parts = chunks(trips, 3)
    print(parts)
    with Pool(2) as pool:
        bests = pool.map(longest, parts)
    print(bests, max(bests))
