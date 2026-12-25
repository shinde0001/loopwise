from multiprocessing import Pool


def report(line):
    name, *trips = line.split()
    minutes = [int(t) for t in trips]
    if not minutes:
        return f"{name}: no trips"
    return f"{name}: {len(minutes)} trips, {sum(minutes)} minutes, longest {max(minutes)}"


if __name__ == "__main__":
    lines = []
    while True:
        line = input()
        if line == "end":
            break
        lines.append(line)
    with Pool(2) as pool:
        for text in pool.map(report, lines):
            print(text)
