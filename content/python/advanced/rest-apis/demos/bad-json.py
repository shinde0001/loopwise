import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.error import HTTPError
from urllib.request import Request, urlopen


class Bookings(BaseHTTPRequestHandler):
    def do_POST(self):
        length = int(self.headers["Content-Length"])
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw)
        except json.JSONDecodeError:
            self.send_response(400)
            self.end_headers()
            self.wfile.write(json.dumps({"error": "bad JSON"}).encode())
            return
        self.send_response(201)
        self.end_headers()
        self.wfile.write(json.dumps({"got": data}).encode())

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Bookings)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/bookings"
for text in ['{"station": "Park"}', "{station: Park}"]:
    try:
        response = urlopen(Request(url, data=text.encode(), method="POST"))
    except HTTPError as error:
        response = error
    print(response.status, response.read().decode())
server.shutdown()
