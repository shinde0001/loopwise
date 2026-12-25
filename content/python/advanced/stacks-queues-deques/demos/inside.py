lines = ["begin Park", "begin Dock", "end Dock", "end Park"]
open_blocks = []

for line in lines:
    word, name = line.split()
    if word == "begin":
        open_blocks.append(name)
    elif open_blocks and open_blocks[-1] == name:
        open_blocks.pop()
    else:
        print("Wrong end:", name)

print("Still open:", open_blocks)
