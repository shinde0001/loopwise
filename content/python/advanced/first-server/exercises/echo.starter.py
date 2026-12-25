import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.error import HTTPError
from urllib.request import urlopen


class StationDesk(BaseHTTPRequestHandler):
    def do_GET(self):
        # Answer: you asked for /the/path
        body = "hello".encode()
        self.send_response(200)
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), StationDesk)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
while True:
    path = input()
    if path == "end":
        break
    try:
        with urlopen(base + path) as response:
            print(response.status, response.read().decode())
    except HTTPError as error:
        print(error.code, error.read().decode())
server.shutdown()
