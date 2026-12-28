def route(score, high, low):
    if score >= high:
        return "spam"
    if score <= low:
        return "inbox"
    return "person"


scores = [97, 3, 55, 91, 12, 48, 99, 8, 72, 5]
for high, low in [(90, 10), (60, 40)]:
    counts = {"spam": 0, "inbox": 0, "person": 0}
    for score in scores:
        counts[route(score, high, low)] += 1
    print(f"{high}/{low}: spam {counts['spam']}, inbox {counts['inbox']}, a person {counts['person']}")
