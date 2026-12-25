line = input()
parts = line.split(" ")
if len(parts) != 3:
    print("bad request")
else:
    method, path, version = parts
    print("method:", method)
    print("path:", path)
