def as_numbers(version):
    parts = version.split(".")
    return tuple([int(p) for p in parts])


old = as_numbers("0.9.1")
new = as_numbers("0.12.0")
print(old < new)
