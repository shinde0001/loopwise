needs = {"numpy": [], "scipy": ["numpy"], "scikit-learn": ["numpy", "scipy"]}


def everything(package, found):
    if package in found:
        return
    found.add(package)
    for other in needs[package]:
        everything(other, found)


found = set()
everything("scikit-learn", found)
print(sorted(found))
