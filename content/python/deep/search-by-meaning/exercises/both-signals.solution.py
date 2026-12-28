import sys


def words(text):
    return set(text.lower().split())


lines = sys.stdin.read().splitlines()
question = lines[0]
# Every other line is: meaning score;title
pages = []
for line in lines[1:]:
    number, title = line.split(";")
    total = float(number) + 0.1 * len(words(question) & words(title))
    pages.append((total, title))

# Rank by meaning score plus 0.1 for every shared word.
for score, title in sorted(pages, key=lambda page: page[0], reverse=True)[:2]:
    print(f"{score:.2f} {title}")
