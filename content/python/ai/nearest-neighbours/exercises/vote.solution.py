first = input().split()
k = int(first[0])
new = float(first[1])
values = input().split()
labels = input().split()

members = sorted(zip(values, labels), key=lambda pair: abs(float(pair[0]) - new))
nearest = [label for _, label in members[:k]]
print("Neighbours:", " ".join(nearest))
votes = nearest.count("1")
if votes * 2 > k:
    print("Answer: 1")
else:
    print("Answer: 0")
