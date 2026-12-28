scores = {"Refunds": 0.66, "Cards": 0.34, "Flat tyre": 0.05, "Hours": 0.02}
limit = 0.2
top = sorted(scores, key=scores.get, reverse=True)[:3]
for title in top:
    if scores[title] >= limit:
        print("show", title)
    else:
        print("hide", title)
