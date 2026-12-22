minutes = {}
trips = ["Mira;42", "Jo;8", "Mira;13", "Ben;30", "Jo;5"]

for line in trips:
    name, text = line.split(";")
    minutes[name] = minutes.get(name, 0) + int(text)

print(minutes)
