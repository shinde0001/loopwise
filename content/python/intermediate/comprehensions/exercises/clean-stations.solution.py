line = input()

names = [part.strip() for part in line.split(";") if part.strip()]

print(", ".join(names))
print(f"{len(names)} stations")
