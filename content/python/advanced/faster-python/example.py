def night_report(trips, stations, blocked_cards):
    name_of = dict(stations)
    blocked = set(blocked_cards)
    lines = []
    for number, card in trips:
        if card in blocked:
            lines.append(f"blocked card at {name_of[number]}")
    return "\n".join(lines)


stations = [(1, "Park"), (2, "Harbour"), (3, "Museum")]
trips = [(1, 501), (2, 777), (3, 502), (1, 777)]
print(night_report(trips, stations, [777, 900]))
