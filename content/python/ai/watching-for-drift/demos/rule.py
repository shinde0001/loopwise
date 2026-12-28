before = [12, 16, 12, 16, 15, 18, 13, 17]
now = [9, 11, 10, 10, 14, 8, 9, 12]

for name, rides in [("before", before), ("now", now)]:
    flagged = [r for r in rides if r < 10]
    print(name, "- members with fewer than 10 rides:", len(flagged), "of", len(rides))
