from collections import Counter

starts = Counter(["Park", "Harbour", "Park", "Zoo", "Park", "Zoo"])

for station, number in starts.most_common(2):
    print(station, number)

starts.update(["Harbour", "Harbour", "Harbour"])
print(starts.most_common(1))
print(starts.total(), "starts together")
