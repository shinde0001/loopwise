def report(station, *counts, unit="bikes", **notes):
    total = sum(counts)
    print(f"{station}: {total} {unit} in {len(counts)} hours")
    for key, value in notes.items():
        print(f"  {key}: {value}")


report("Harbour", 4, 7, 2)
report("Park", unit="helmets")
hours = [3, 5]
extra = {"driver": "Jo", "weather": "rain"}
report("Market", *hours, **extra)
