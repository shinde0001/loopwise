rows = ["Mira;42", "Jo;x", "Ana;118", "Ben;65"]

result = [r.split(";")[0].upper() + ("!" if int(r.split(";")[1]) > 100 else "") for r in rows if r.split(";")[1].isdigit() and int(r.split(";")[1]) > 60]

print(result)
