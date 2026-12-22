phones = {"Mira": "555-01", "Jo": "555-02"}

phones["Ben"] = "555-03"
phones["Jo"] = "555-99"

print("Mira:", phones["Mira"])
print("Ana:", phones.get("Ana", "no number"))
print("Jo" in phones, "555-01" in phones)

del phones["Mira"]
for name, phone in phones.items():
    print(f"{name} -> {phone}")

print(len(phones), "numbers")
