def count_bikes(texts):
    print("Gate open")
    total = 0
    try:
        for text in texts:
            total = total + int(text)
    finally:
        print("Gate closed")
    return total


print(count_bikes(["12", "8"]))
print(count_bikes(["12", "?"]))
