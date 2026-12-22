for station in ["Harbour", "Park", "Museum"]:
    with open("stations.txt", "w", encoding="utf-8") as f:
        f.write(station + "\n")

with open("stations.txt", encoding="utf-8") as f:
    print(f.read(), end="")
