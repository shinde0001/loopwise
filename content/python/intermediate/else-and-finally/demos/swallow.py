def count_bikes(texts):
    total = 0
    try:
        for text in texts:
            total = total + int(text)
    finally:
        return total


print(count_bikes(["12", "?", "8"]))
