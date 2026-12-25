import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.request import urlopen

visits = {}


class Counter(BaseHTTPRequestHandler):
    def do_GET(self):
        self.mine = getattr(self, "mine", 0) + 1
        visits[self.path] = visits.get(self.path, 0) + 1
        body = f"object saw {self.mine}, path seen {visits[self.path]}"
        self.send_response(200)
        self.end_headers()
        self.wfile.write(body.encode())

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Counter)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/stations/Park"
for _ in range(3):
    print(urlopen(url).read().decode())
server.shutdown()
