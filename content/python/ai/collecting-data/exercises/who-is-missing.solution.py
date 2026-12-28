everything = [name.strip() for name in input().split(",") if name.strip()]
collected = [name.strip() for name in input().split(",") if name.strip()]

missing = sorted(name for name in everything if name not in collected)
if missing:
    print("Missing: " + ", ".join(missing))
else:
    print("Nobody missing")
