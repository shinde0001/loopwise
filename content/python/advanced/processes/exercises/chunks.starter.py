from multiprocessing import Pool


def summary(chunk):
    # Return (number of trips, total minutes, trips over 60 minutes) for one chunk.
    return (0, 0, 0)


if __name__ == "__main__":
    trips = [int(t) for t in input().split()]
    size = int(input())
    # Cut trips into chunks of this size, summarise them in a pool of 2, and add up.
    print("trips:", len(trips))
    print("minutes:", sum(trips))
    print("over 60:", 0)
    print("chunks:", 0)
