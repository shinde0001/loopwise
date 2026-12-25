from multiprocessing import Pool


def day_total(trips):
    return sum(minutes * minutes % 97 for minutes in trips)


if __name__ == "__main__":
    days = [list(range(1, 200001)), list(range(5, 150001)), list(range(9, 100001))]
    with Pool(2) as pool:
        totals = pool.map(day_total, days)
    print(totals)
    print(totals == [day_total(day) for day in days])
