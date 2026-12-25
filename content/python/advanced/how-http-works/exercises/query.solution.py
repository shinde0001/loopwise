from urllib.parse import parse_qsl

target = input()
path, _, query = target.partition("?")
print("path:", path)
for name, value in sorted(parse_qsl(query)):
    print(f"{name} = {value}")
