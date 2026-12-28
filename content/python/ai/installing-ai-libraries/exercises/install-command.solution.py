names = input().split()

unique = []
for name in names:
    if name not in unique:
        unique.append(name)
if unique:
    print("python3 -m pip install " + " ".join(unique))
else:
    print("nothing to install")
