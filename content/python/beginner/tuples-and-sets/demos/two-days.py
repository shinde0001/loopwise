monday = {"Mira", "Jo", "Ben"}
tuesday = {"Jo", "Ana"}

print("Both days:", sorted(monday & tuesday))
print("Any day:", sorted(monday | tuesday))
print("Only Monday:", sorted(monday - tuesday))
