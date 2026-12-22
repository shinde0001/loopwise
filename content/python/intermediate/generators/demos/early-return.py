def until_closed(lines):
    for line in lines:
        if line == "closed":
            return
        yield line


for line in until_closed(["Park", "Harbour", "closed", "Museum"]):
    print(line)
print("end of day")
