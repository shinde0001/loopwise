import sys

try:
    import folium
except ModuleNotFoundError as e:
    print(f"This program needs the package {e.name}.")
    print("Install it with: python3 -m pip install -r requirements.txt")
    sys.exit(1)

print("The map is ready.")
