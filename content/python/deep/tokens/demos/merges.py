words = {"ride": 5, "rid": 2, "kid": 2}
splits = {word: list(word) for word in words}

for step in range(1, 4):
    pairs = {}
    for word, count in words.items():
        parts = splits[word]
        for i in range(len(parts) - 1):
            pair = (parts[i], parts[i + 1])
            pairs[pair] = pairs.get(pair, 0) + count
    best = max(pairs, key=pairs.get)
    print(f"step {step}: join {best[0]} + {best[1]}, seen {pairs[best]} times")

    for word, parts in splits.items():
        joined = []
        i = 0
        while i < len(parts):
            if tuple(parts[i:i + 2]) == best:
                joined.append(best[0] + best[1])
                i += 2
            else:
                joined.append(parts[i])
                i += 1
        splits[word] = joined
    print("  ", list(splits.values()))
