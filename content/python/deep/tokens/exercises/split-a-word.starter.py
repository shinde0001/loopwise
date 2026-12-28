VOCAB = ["[UNK]", "un", "lock", "##lock", "##ed", "##s", "ride", "##r", "##able", "bike", "e", "##bike"]


def split(word):
    pieces = []
    # Take the longest piece of the list that fits at the current place.
    # Pieces after the start of the word begin with ##.
    return pieces


word = input()
pieces = split(word)
print(" ".join(pieces))
print(" ".join(str(VOCAB.index(p)) for p in pieces))
