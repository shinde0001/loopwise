def clean(trips):
    return [t for t in trips if t > 0]


def cap(trips):
    return [min(t, 60) for t in trips]


def total(trips):
    result = 0
    for t in trips[1:]:
        result += t
    return result


raw = [30, -5, 90, 15]
cleaned = clean(raw)
capped = cap(cleaned)
answer = total(capped)
print(cleaned)
print(capped)
print(answer)
