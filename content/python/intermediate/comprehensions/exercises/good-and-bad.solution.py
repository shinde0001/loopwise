parts = input().split(";")

good = [int(part) for part in parts if part.isdigit()]
bad = [part for part in parts if part and not part.isdigit()]

print(f"Total: {sum(good)} from {len(good)} counts")
if bad:
    print("Bad: " + ", ".join(bad))
else:
    print("Bad: none")
