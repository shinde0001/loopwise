line = input()

# Clean each part, and leave out the empty ones.
names = line.split(";")

print(", ".join(names))
print(f"{len(names)} stations")
