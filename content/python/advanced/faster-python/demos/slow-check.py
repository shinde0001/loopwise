steps = 0


def is_blocked(card, blocked_cards):
    global steps
    for blocked in blocked_cards:
        steps += 1
        if blocked == card:
            return True
    return False


blocked_cards = list(range(0, 50_000, 5))
for card in [0, 25_000, 49_999]:
    print(card, is_blocked(card, blocked_cards))
print("comparisons:", steps)
