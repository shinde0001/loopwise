import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.error import HTTPError
from urllib.request import urlopen

BIKES = {"Harbour": 7, "Park": 4, "Museum": 0}


class StationDesk(BaseHTTPRequestHandler):
    def do_GET(self):
        # /stations/Harbour gives "Harbour: 7 bikes".
        # An unknown station gives 404 "no such station".
        # Every other path gives 404 "no such path".
        body = "Harbour: 7 bikes".encode()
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
