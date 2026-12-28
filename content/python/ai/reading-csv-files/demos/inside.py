text = "station,trips\nHarbour,183\nHill Park,129\n"
lines = text.split("\n")
names = lines[0].split(",")
columns = {name: [] for name in names}
for line in lines[1:]:
    if line:
        for name, value in zip(names, line.split(",")):
            columns[name].append(value)
columns["trips"] = [int(v) for v in columns["trips"]]
print(columns)
