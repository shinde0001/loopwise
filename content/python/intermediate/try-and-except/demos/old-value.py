total = 0
for text in ["42", "4x", "8"]:
    try:
        minutes = int(text)
    except ValueError:
        print("Bad text:", text)
    total = total + minutes
print("Total:", total)
