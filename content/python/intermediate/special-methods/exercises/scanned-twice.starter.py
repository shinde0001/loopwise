class Tag:
    def __init__(self, text):
        self.text = text

    def __str__(self):
        return self.text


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
