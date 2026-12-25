import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.error import HTTPError
from urllib.request import urlopen

BIKES = {"Harbour": 7, "Park": 4}


class StationDesk(BaseHTTPRequestHandler):
    def do_GET(self):
        name = self.path.removeprefix("/stations/")
        if name in BIKES:
            self.answer(200, f"{name}: {BIKES[name]} bikes")
        else:
            self.answer(404, "no such station")

    def answer(self, code, text):
        body = text.encode()
        self.send_response(code)
        self.send_header("Content-Type", "text/plain")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), StationDesk)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
for path in ["/stations/Park", "/stations/Atlantis"]:
    try:
        with urlopen(base + path) as response:
            print(response.status, response.read().decode())
    except HTTPError as error:
        print(error.code, error.read().decode())
server.shutdown()
