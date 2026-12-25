from concurrent.futures import ProcessPoolExecutor


def day_total(trips):
    return sum(minutes * minutes % 97 for minutes in trips)


if __name__ == "__main__":
    days = [list(range(1, 200001)), list(range(5, 150001))]
    with ProcessPoolExecutor(max_workers=2) as pool:
        future = pool.submit(day_total, days[0])
        print(future.result())
        print(list(pool.map(day_total, days)))
