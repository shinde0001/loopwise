def old_label(name, free):
    if free == 0:
        return name + ": empty"
    else:
        if free == 1:
            return name + ": " + str(free) + " bike"
        else:
            return name + ": " + str(free) + " bikes"


def new_label(name, free):
    if free == 0:
        return f"{name}: empty"
    word = "bike" if free == 1 else "bikes"
    return f"{name}: {free} {word}"


for free in [0, 1, 7]:
    assert old_label("Park", free) == new_label("Park", free)
    print(new_label("Park", free))
