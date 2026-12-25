names = [f"member{i}" for i in range(1000)]


def is_in(value, items):
    looks = 0
    for item in items:
        looks += 1
        if item == value:
            return True, looks
    return False, looks


seen = []
total = 0
for name in names:
    found, looks = is_in(name, seen)
    total += looks
    if not found:
        seen.append(name)

print(len(seen), "different members")
print(total, "looks")
