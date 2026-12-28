truth = [8, 8, 1, 8, 1, 3]
guess = [8, 1, 1, 1, 1, 8]

table = {}
for t, g in zip(truth, guess):
    pair = (t, g)
    table[pair] = table.get(pair, 0) + 1

for (t, g), count in sorted(table.items()):
    print("truth", t, "guess", g, "count", count)
