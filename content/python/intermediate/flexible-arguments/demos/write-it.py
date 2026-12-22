def summary(station, *counts, label="trips"):
    best = max(counts, default=0)
    print(f"{station}: {sum(counts)} {label}, best hour {best}")


summary("Harbour", 4, 7, 2)
summary("Old Mill")
week = [5, 5, 9]
summary("Park", *week, label="returns")
