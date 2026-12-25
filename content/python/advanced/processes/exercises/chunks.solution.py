from multiprocessing import Pool


def summary(chunk):
    return (len(chunk), sum(chunk), sum(1 for t in chunk if t > 60))


if __name__ == "__main__":
    trips = [int(t) for t in input().split()]
    size = int(input())
    chunks = [trips[i:i + size] for i in range(0, len(trips), size)]
    with Pool(2) as pool:
        parts = pool.map(summary, chunks)
    print("trips:", sum(p[0] for p in parts))
    print("minutes:", sum(p[1] for p in parts))
    print("over 60:", sum(p[2] for p in parts))
    print("chunks:", len(chunks))
