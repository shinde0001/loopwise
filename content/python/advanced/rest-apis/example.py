import itertools
import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.request import Request, urlopen

bookings = {}
numbers = itertools.count(1)


class Bookings(BaseHTTPRequestHandler):
    def do_POST(self):
        length = int(self.headers["Content-Length"])
        data = json.loads(self.rfile.read(length))
        number = next(numbers)
        bookings[number] = data["station"]
        self.send_response(201)
        self.send_header("Location", f"/bookings/{number}")
        self.end_headers()

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Bookings)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/bookings"
body = json.dumps({"station": "Park"}).encode()
with urlopen(Request(url, data=body, method="POST")) as response:
    print(response.status, response.headers["Location"])
print(bookings)
server.shutdown()
