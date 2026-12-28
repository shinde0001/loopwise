def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def search(index, query, limit):
    scored = [(dot(query, vector), title) for title, vector in index]
    scored.sort(reverse=True)
    return [hit for hit in scored[:3] if hit[0] >= limit]


index = [
    ("Refunds", [1.0, 0.0]),
    ("Flat tyre", [0.0, 1.0]),
    ("Cards", [0.8, 0.6]),
    ("Opening hours", [-0.6, 0.8]),
]
for query in [[0.96, 0.28], [-0.28, -0.96]]:
    hits = search(index, query, 0.5)
    if not hits:
        print("No answer: please ask the hire desk")
    for score, title in hits:
        print(f"{score:.2f} {title}")
    print("---")
