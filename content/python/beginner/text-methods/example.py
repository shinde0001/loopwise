message = "  Bike 42 is BROKEN. The brake is broken.  "

clean = message.strip().lower()
print(clean)

if "broken" in clean:
    print("To the workshop!")

print("First at position", clean.find("broken"))
print("How often:", clean.count("broken"))
print("Reply:", clean.replace("broken", "in repair"))
print("Before and after:", len(message), len(clean))
