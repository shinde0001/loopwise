line = input()
names = []
for part in line.split(","):
    if part.strip() != "":
        names.append(part.strip())
inputs = len(names)
print(f"Inputs: {inputs}, parameters: {inputs + 1}")
