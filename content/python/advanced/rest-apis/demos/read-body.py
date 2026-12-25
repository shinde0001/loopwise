import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.error import HTTPError
from urllib.request import Request, urlopen


class Look(BaseHTTPRequestHandler):
    def do_POST(self):
        length = int(self.headers["Content-Length"])
        raw = self.rfile.read(length)
        print("Content-Length:", length)
        print("Content-Type:", self.headers["Content-Type"])
        print("bytes:", raw)
        print("data:", json.loads(raw))
        self.send_response(204)
        self.end_headers()

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Look)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/bookings"
body = json.dumps({"station": "Park", "bikes": 2}).encode()
request = Request(url, data=body, method="POST")
request.add_header("Content-Type", "application/json")
print("status:", urlopen(request).status)
server.shutdown()
