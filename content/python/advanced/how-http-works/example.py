request = "GET /stations/Harbour HTTP/1.1\r\nHost: bikes.example\r\nAccept: text/plain\r\n\r\n"
head, body = request.split("\r\n\r\n")
lines = head.split("\r\n")
method, path, version = lines[0].split(" ")
headers = {}
for line in lines[1:]:
    name, value = line.split(": ")
    headers[name] = value
print(method, path, version)
print(headers["Host"])
print(len(body))
