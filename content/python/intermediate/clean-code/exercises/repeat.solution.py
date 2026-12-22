def station_line(name: str, text: str) -> str:
    """Return the report line for one station."""
    minutes = [int(part) for part in text.split()]
    return f"{name}: {len(minutes)} trips, longest {max(minutes, default=0)}"


for name in ["Park", "Pier", "Hill"]:
    print(station_line(name, input()))
