line = input()
values = line.split()

missing = 0
impossible = 0
good = []
for value in values:
    if value == "?":
        missing += 1
    elif int(value) < 0 or int(value) > 500:
        impossible += 1
    else:
        good.append(int(value))

print(f"Good: {len(good)}, missing: {missing}, impossible: {impossible}")
if good:
    print(f"Mean of the good ones: {sum(good) / len(good):.1f}")
else:
    print("No good values")
