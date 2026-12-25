from multiprocessing import Pool

if __name__ == "__main__":
    with Pool(2) as pool:
        print(pool.map(lambda minutes: 50 + 2 * minutes, [30, 10]))
