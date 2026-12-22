def count_bikes(texts):
    print("Gate open")
    total = 0
    for text in texts:
        total = total + int(text)
    print("Gate closed")
    return total


print(count_bikes(["12", "8"]))
print(count_bikes(["12", "?"]))
