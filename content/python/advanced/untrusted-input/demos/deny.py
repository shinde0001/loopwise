def clean(name):
    return name.replace("../", "")


print(clean("../secret.txt"))
print(clean("....//secret.txt"))
