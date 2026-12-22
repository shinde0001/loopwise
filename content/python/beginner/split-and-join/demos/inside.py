line = "Jo;8;12"
parts = line.split(";")
minutes = int(parts[1])
parts[0] = "Joanna"
new_line = " / ".join(parts)
print(new_line)
print(line)
