built = 0


def blocked_set(cards):
    global built
    built += 1
    return set(cards)


blocked_cards = [777, 900, 1234]
trips = [501, 777, 502, 900, 503]

found = 0
for card in trips:
    if card in blocked_set(blocked_cards):
        found += 1
print("inside the loop:", found, "found, set built", built, "times")

built = 0
blocked = blocked_set(blocked_cards)
found = 0
for card in trips:
    if card in blocked:
        found += 1
print("before the loop:", found, "found, set built", built, "time")
