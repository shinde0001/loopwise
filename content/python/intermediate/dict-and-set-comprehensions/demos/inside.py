codes = {"Dock": "DK", "Zoo": "ZO", "Dyke": "DK"}

names = {}
for name, code in codes.items():
    names[code] = name

short = {code: name for name, code in codes.items()}
print(names == short, len(codes), len(names))
