from multiprocessing import Pool

seen = []


def note(station):
    seen.append(station)
    return len(seen)


if __name__ == "__main__":
    with Pool(1) as pool:
        print("the worker's list grew to", pool.map(note, ["Park", "Lake"]))
    print("the main program's list:", seen)
