# A TOY, not a real language model: it learns which letter most often follows the last
# four letters. Real models are far larger, but they too can repeat what they saw.
texts = [
    "refund for the flat tyre, thanks",
    "please call me on 555-0142 about my refund",
    "where is the closest station",
    "the lock is stuck, thanks",
]
following = {}
for text in texts:
    for i in range(4, len(text)):
        key = text[i - 4:i]
        following.setdefault(key, {})
        following[key][text[i]] = following[key].get(text[i], 0) + 1


def continue_text(start, letters):
    for _ in range(letters):
        counts = following.get(start[-4:])
        if not counts:
            break
        start += max(sorted(counts), key=counts.get)
    return start


print(continue_text("call me on 5", 13))
print(continue_text("where is the ", 15))
