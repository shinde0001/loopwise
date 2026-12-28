columns = input().split()
values = {}
for pair in input().split():
    name, value = pair.split("=")
    values[name] = value

result = []
for name in columns:
    if name not in values:
        print("Missing:", name)
        break
    result.append(values[name])
else:
    print(" ".join(result))
