lines = ["Mira;42", "Jo;4x", "Ana", "Ben;8"]
good = []

for line in lines:
    parts = line.split(";")
    try:
        minutes = int(parts[1])
    except IndexError:
        print("No minutes in this line:", line)
        continue
    except ValueError as error:
        print("Problem:", error)
        continue
    good.append((parts[0], minutes))

print(good)
print(len(good), "of", len(lines), "lines used")
