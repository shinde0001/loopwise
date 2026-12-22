message = " The BIKE at Harbour station has no light "

clean = message.strip()
print(clean)
print(len(message) - len(clean), "spaces removed")
print("light" in clean)
