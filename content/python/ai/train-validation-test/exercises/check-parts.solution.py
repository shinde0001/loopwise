labels = input().split()
n = len(labels)
a = n * 6 // 10
b = a + n * 2 // 10
parts = [("Train", labels[:a]), ("Validation", labels[a:b]), ("Test", labels[b:])]
empty = []
for name, part in parts:
    left = part.count("1")
    print(f"{name}: {left} left of {len(part)}")
    if left == 0:
        empty.append(name)
if empty:
    for name in empty:
        print(f"Problem: no leaver in the {name.lower()} part")
else:
    print("Every part has leavers")
