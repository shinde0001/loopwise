with open("stations.txt", "w", encoding="utf-8") as f:
    f.write("Harbour\nPark\n")

names = []
with open("stations.txt", encoding="utf-8") as f:
    for line in f:
        names.append(line.strip())
print(names)
