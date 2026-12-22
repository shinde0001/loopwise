codes = {"Dock": "DK", "Zoo": "ZO", "Dyke": "DK"}
names = {code: name for name, code in codes.items()}

if len(names) < len(codes):
    print("Some codes are used twice:", len(codes) - len(names), "lost")
