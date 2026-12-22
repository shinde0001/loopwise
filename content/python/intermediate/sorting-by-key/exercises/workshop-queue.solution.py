RANKS = {"urgent": 0, "soon": 1, "later": 2}


def place_in_queue(bike):
    _, state, km = bike
    if km == "?":
        return (RANKS[state], 1, 0)
    return (RANKS[state], 0, -int(km))


n = int(input())
bikes = [input().split(";") for _ in range(n)]

if bikes:
    print(" ".join([bike[0] for bike in sorted(bikes, key=place_in_queue)]))
else:
    print("Nothing to do.")
