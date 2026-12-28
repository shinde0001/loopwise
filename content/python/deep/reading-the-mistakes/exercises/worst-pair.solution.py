truth = input().split()
guess = input().split()

table = {}
for t, g in zip(truth, guess):
    if t != g:
        table[(t, g)] = table.get((t, g), 0) + 1

if table:
    pair = min(table, key=lambda p: (-table[p], p))
    print(f"{pair[0]} read as {pair[1]}, {table[pair]} times")
else:
    print("no mistakes")
