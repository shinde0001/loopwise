status_line = input()
code = int(status_line.split(" ")[1])
if 200 <= code <= 299:
    group = "success"
elif 300 <= code <= 399:
    group = "look elsewhere"
elif 400 <= code <= 499:
    group = "mistake of the client"
elif 500 <= code <= 599:
    group = "mistake of the server"
else:
    group = "unknown"
print(code, group)
