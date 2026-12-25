status = "200 OK"
body = "Harbour: 7 bikes"

response = (
    f"HTTP/1.1 {status}\r\n"
    "Content-Type: text/plain\r\n"
    f"Content-Length: {len(body.encode())}\r\n"
    "\r\n"
    f"{body}"
)
for line in response.split("\r\n"):
    print(line)
