n = int(input())
# The test night: these lines build the data. Keep them as they are.
blocked_cards = list(range(0, 3 * n, 3))
trip_cards = [(i * 7) % (3 * n) for i in range(n)]

blocked = set(blocked_cards)
found = 0
for card in trip_cards:
    if card in blocked:
        found += 1
print("blocked trips:", found)
