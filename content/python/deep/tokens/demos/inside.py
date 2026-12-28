vocab = ["un", "##lock", "##ed", "##l"]
word = "unlocked"
pieces = []
start = 0
while start < len(word):
    end = len(word)
    while end > start:
        piece = word[start:end]
        if start > 0:
            piece = "##" + piece
        if piece in vocab:
            break
        end -= 1
    pieces.append(piece)
    start = end
print(pieces)
