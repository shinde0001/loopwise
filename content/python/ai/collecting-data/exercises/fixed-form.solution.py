line = input()
fields = [part.strip() for part in line.split(",")]

if len(fields) != 3 or fields[0] == "":
    print("Wrong form")
else:
    member, months, complaints = fields
    if months == "":
        months = "unknown"
    if complaints == "":
        complaints = "unknown"
    print(f"member={member} months={months} complaints={complaints}")
