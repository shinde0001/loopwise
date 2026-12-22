total = 0
for text in ["42", "4x", "8", "l5", "2O"]:
    try:
        total = total + int(text)
    except ValueError:
        pass
print("Total:", total)
