import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.error import HTTPError
from urllib.request import Request, urlopen

STATIONS = ["Harbour", "Museum", "Park"]
bookings = {1: "Park", 2: "Harbour"}
next_number = 3


class Bookings(BaseHTTPRequestHandler):
    def do_GET(self):
        number = self.booking_number()
        if number in bookings:
            self.answer(200, {"number": number, "station": bookings[number]})
        else:
            self.answer(404, {"error": "no such booking"})

    def do_POST(self):
        global next_number
        if self.path != "/bookings":
            self.answer(404, {"error": "no such path"})
            return
        length = int(self.headers["Content-Length"])
        try:
            data = json.loads(self.rfile.read(length))
        except json.JSONDecodeError:
            self.answer(400, {"error": "bad JSON"})
            return
        station = data.get("station") if isinstance(data, dict) else None
        if station not in STATIONS:
            self.answer(400, {"error": "unknown station"})
            return
        number = next_number
        next_number += 1
        bookings[number] = station
        self.answer(201, {"number": number, "station": station})

    def booking_number(self):
        parts = self.path.split("/")
        if len(parts) == 3 and parts[1] == "bookings" and parts[2].isdigit():
            return int(parts[2])
        return None

    def answer(self, code, data=None):
        self.send_response(code)
        self.end_headers()
        if data is not None:
            self.wfile.write(json.dumps(data).encode())

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Bookings)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
while True:
    line = input()
    if line == "end":
        break
    method, path, *rest = line.split(" ", 2)
    data = rest[0].encode() if rest else None
    try:
        response = urlopen(Request(base + path, data=data, method=method))
    except HTTPError as error:
        response = error
    text = response.read().decode()
    print(response.status, text) if text else print(response.status)
server.shutdown()
