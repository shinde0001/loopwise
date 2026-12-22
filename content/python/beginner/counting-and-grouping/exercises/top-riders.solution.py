def by_total(entry):
    return entry[1]


n = int(input())
minutes = {}

for i in range(n):
    name, text = input().split(";")
    minutes[name] = minutes.get(name, 0) + int(text)

ranking = sorted(minutes.items(), key=by_total, reverse=True)
for name, total in ranking[:3]:
    print(f"{name}: {total}")
