import socket
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer


class Desk(BaseHTTPRequestHandler):
    def do_GET(self):
        body = b"Harbour: 7 bikes"
        self.send_response(200)
        self.send_header("Content-Type", "text/plain")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Desk)
threading.Thread(target=server.serve_forever, daemon=True).start()

# Send the request as plain text, and collect every byte of the reply.
connection = socket.create_connection(("127.0.0.1", server.server_port))
connection.sendall(b"GET /stations/Harbour HTTP/1.1\r\nHost: bikes.example\r\n\r\n")
reply = b""
while True:
    part = connection.recv(1024)
    if not part:
        break
    reply += part

# Date and Server change from run to run, so they are not shown.
for line in reply.decode().split("\r\n"):
    if not line.startswith(("Date:", "Server:")):
        print(line)
