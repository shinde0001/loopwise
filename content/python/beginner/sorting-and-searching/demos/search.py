def find(names, wanted):
    for i, name in enumerate(names):
        if name == wanted:
            return i
    return None


queue = ["Ada", "Bo", "Iris", "Cem"]
print(find(queue, "Iris"))
print(find(queue, "Zoe"))
