names = ["Anna"]
words = ["I", "am", "Anna", "and", "late"]
out = []
for word in words:
    if word in names:
        out.append("[name]")
    else:
        out.append(word)
print(" ".join(out))
