def as_numbers(version):
    return tuple([int(part) for part in version.split(".")])


required = ["folium==0.17.0", "requests==2.32.3", "branca==0.8.0"]
installed = {"folium": "0.9.1", "requests": "2.32.3"}

for line in required:
    name, wanted = line.split("==")
    found = installed.get(name)
    if found is None:
        print(f"{name}: missing")
    elif as_numbers(found) < as_numbers(wanted):
        print(f"{name}: {found} is older than {wanted}")
    else:
        print(f"{name}: fine")
