import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.error import HTTPError
from urllib.parse import parse_qs, urlsplit
from urllib.request import urlopen

BIKES = {"Harbour": 7, "Park": 4, "Museum": 0}


class StationDesk(BaseHTTPRequestHandler):
    def do_GET(self):
        parts = urlsplit(self.path)
        if parts.path != "/stations":
            self.answer(404, {"error": "no such path"})
            return
        query = parse_qs(parts.query)
        least = int(query["min"][0]) if "min" in query else 0
        found = [
            {"name": name, "bikes": bikes}
            for name, bikes in sorted(BIKES.items())
            if bikes >= least
        ]
        self.answer(200, found)

    def answer(self, code, data):
        body = json.dumps(data).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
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
            print(response.status, response.headers["Content-Type"])
            print(response.read().decode())
    except HTTPError as error:
        print(error.code, error.headers["Content-Type"])
        print(error.read().decode())
server.shutdown()
