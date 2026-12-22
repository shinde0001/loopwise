with open("report.txt", "w", encoding="utf-8") as f:
    print("Harbour", 340, file=f)
    print("Park", 215, file=f)
print("Saved.")

with open("report.txt", encoding="utf-8") as f:
    print(f.read(), end="")
