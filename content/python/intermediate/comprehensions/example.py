parts = ["12", " 9 ", "", "error", "15"]

counts = [int(p) for p in parts if p.strip().isdigit()]
bad = [p for p in parts if not p.strip().isdigit()]
notes = ["busy" if n > 10 else "quiet" for n in counts]

print(counts)
print(bad)
print(notes)
print(sum([n - 10 for n in counts if n > 10]))
