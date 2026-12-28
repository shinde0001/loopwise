VOCAB = ["[UNK]", "un", "lock", "##lock", "##ed", "##s", "ride", "##r", "##able", "bike", "e", "##bike"]


def split(word):
    pieces = []
    start = 0
    while start < len(word):
        end = len(word)
        while end > start:
            piece = word[start:end]
            if start > 0:
                piece = "##" + piece
            if piece in VOCAB:
                break
            end -= 1
        if end == start:
            return ["[UNK]"]
        pieces.append(piece)
        start = end
    return pieces


word = input()
pieces = split(word)
print(" ".join(pieces))
print(" ".join(str(VOCAB.index(p)) for p in pieces))
