changes = ["close Zoo"]

for press in range(2):
    if changes:
        print("Undo:", changes.pop())
    else:
        print("Nothing to undo")
