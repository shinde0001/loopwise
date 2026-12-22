# file: main.py
with open("requirements.txt", encoding="utf-8") as f:
    lines = [line.strip() for line in f]

for line in lines:
    if not line or line.startswith("#"):
        continue
    if "==" in line:
        name, version = line.split("==")
        print(f"{name:<10} exactly {version}")
    else:
        print(f"{line:<10} any version")
# file: requirements.txt
# needed for the map
folium==0.17.0
branca==0.8.0

# needed for the weather
requests
