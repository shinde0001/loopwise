rows = ["Mira;42", "Jo;x", "Ana;118", "Ben;65"]

result = []
for row in rows:
    name, minutes = row.split(";")
    if not minutes.isdigit() or int(minutes) <= 60:
        continue
    mark = "!" if int(minutes) > 100 else ""
    result.append(name.upper() + mark)

print(result)
