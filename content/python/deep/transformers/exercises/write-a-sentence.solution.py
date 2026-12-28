NEXT = {
    "the": {"bike": 3, "lock": 2, "station": 1},
    "bike": {"is": 3, "needs": 1},
    "lock": {"is": 3, "needs": 1},
    "station": {"is": 3},
    "is": {"broken": 2, "new": 1, "full": 1},
    "needs": {"repair": 3},
    "broken": {".": 3},
    "new": {".": 3},
    "full": {".": 3},
    "repair": {".": 3},
}
start = input().strip()
limit = int(input())

if start not in NEXT:
    print("unknown word")
else:
    text = [start]
    while len(text) < limit and text[-1] != ".":
        found = NEXT[text[-1]]
        text.append(max(found, key=found.get))
    print(" ".join(text))
