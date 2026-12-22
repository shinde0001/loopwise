with open("report.txt", "w", encoding="utf-8") as f:
    f.write("Harbour: 340\n")
    with open("report.txt", encoding="utf-8") as other:
        print("Before closing:", repr(other.read()))

with open("report.txt", encoding="utf-8") as other:
    print("After closing: ", repr(other.read()))
