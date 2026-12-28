def route(score, high, low):
    if score >= high:
        return "spam"
    if score <= low:
        return "inbox"
    return "person"


for score in [97, 55, 3]:
    print(score, "goes to", route(score, 90, 10))
