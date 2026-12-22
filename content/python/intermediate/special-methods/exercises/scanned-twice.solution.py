class Tag:
    def __init__(self, text):
        self.text = text.replace(" ", "").upper()

    def __str__(self):
        return self.text

    def __eq__(self, other):
        if not isinstance(other, Tag):
            return NotImplemented
        return self.text == other.text


tags = []
again = 0
count = int(input())
for i in range(count):
    tag = Tag(input())
    if tag in tags:
        again = again + 1
    else:
        tags.append(tag)

for tag in tags:
    print(tag)
print(f"scanned again: {again}")
