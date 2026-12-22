names = []
line = input()
while line != "end":
    if line != "undo":
        names.append(line)
    elif len(names) > 0:
        gone = names.pop()
        print(f"Removed {gone}")
    else:
        print("Nothing to undo")
    line = input()
print(names)
