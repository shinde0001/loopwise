KNOWN = ["requests", "folium", "pandas", "python-dateutil"]

name = input()
if name in KNOWN:
    print(f"{name}: known")
else:
    print(f"{name}: unknown, check it by hand")
