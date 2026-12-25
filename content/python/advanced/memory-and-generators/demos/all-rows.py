with open("trips.txt", "w") as file:
    for n in range(50_000):
        file.write(f"{n % 12},{n % 90}\n")

rows = []
with open("trips.txt") as file:
    for line in file:
        station, minutes = line.split(",")
        rows.append({"station": int(station), "minutes": int(minutes)})

print("rows kept:", len(rows))
print("total minutes:", sum(row["minutes"] for row in rows))
