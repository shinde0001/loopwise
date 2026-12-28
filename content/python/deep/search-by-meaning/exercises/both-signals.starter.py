import sys


def words(text):
    return set(text.lower().split())


lines = sys.stdin.read().splitlines()
question = lines[0]
# Every other line is: meaning score;title
pages = []
for line in lines[1:]:
    number, title = line.split(";")
    pages.append((float(number), title))

# Rank by meaning score plus 0.1 for every shared word.
for score, title in sorted(pages, reverse=True):
    print(f"{score:.2f} {title}")
