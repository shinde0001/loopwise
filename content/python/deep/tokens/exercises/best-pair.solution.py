words = {}
for item in input().split():
    word, count = item.split(":")
    words[word] = int(count)

pairs = {}
for word, count in words.items():
    for i in range(len(word) - 1):
        pair = word[i] + " " + word[i + 1]
        pairs[pair] = pairs.get(pair, 0) + count

if not pairs:
    print("nothing to join")
else:
    best = min(pairs, key=lambda p: (-pairs[p], p))
    print(f"join {best}: {pairs[best]} times")
