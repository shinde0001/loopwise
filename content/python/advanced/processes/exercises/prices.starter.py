from multiprocessing import Pool

minutes = [int(m) for m in input().split()]
with Pool(2) as pool:
    prices = pool.map(lambda m: 50 + 2 * m, minutes)
for m, p in zip(minutes, prices):
    print(f"{m} minutes: {p} cents")
