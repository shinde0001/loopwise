from concurrent.futures import ThreadPoolExecutor


def day_total(trips):
    # Only calculating: no network, no file, no waiting.
    return sum(minutes * minutes % 97 for minutes in trips)


days = [list(range(1, 200001)), list(range(5, 150001)), list(range(9, 100001))]
with ThreadPoolExecutor(max_workers=3) as pool:
    print(list(pool.map(day_total, days)))
