from multiprocessing import Pool


def price(m):
    return 50 + 2 * m


if __name__ == "__main__":
    minutes = [int(m) for m in input().split()]
    with Pool(2) as pool:
        prices = pool.map(price, minutes)
    for m, p in zip(minutes, prices):
        print(f"{m} minutes: {p} cents")
