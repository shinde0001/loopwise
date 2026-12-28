VOCABULARY = ["free", "win", "bike", "ride", "your", "now"]
notes = [
    "win a free bike now free",
    "your ride",
    "see you tomorrow",
]

for note in notes:
    words = note.split()
    row = [words.count(word) for word in VOCABULARY]
    print(row, "<-", note)
