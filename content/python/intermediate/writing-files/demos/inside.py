lines = ["Harbour: 340", "Park: 215"]

with open("report.txt", "w", encoding="utf-8") as f:
    for line in lines:
        signs = f.write(line + "\n")

with open("report.txt", encoding="utf-8") as f:
    back = f.read().splitlines()
print(back == lines)
