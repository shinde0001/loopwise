columns = input().split()
values = {}
for pair in input().split():
    name, value = pair.split("=")
    values[name] = value

# Print the values in the order of `columns`, or "Missing: name" for the first column that is missing.
