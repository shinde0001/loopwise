import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.request import Request, urlopen


class Weather(BaseHTTPRequestHandler):
    def do_POST(self):
        length = int(self.headers["Content-Length"])
        report = json.loads(self.rfile.read(length))
        answer = {"got": report["station"], "type": self.headers["Content-Type"]}
        self.send_response(201)
        self.end_headers()
        self.wfile.write(json.dumps(answer).encode())

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Weather)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/reports"

body = json.dumps({"station": "Park", "wet": True}).encode()
request = Request(url, data=body, method="POST", headers={"Content-Type": "application/json"})
with urlopen(request, timeout=2) as response:
    print(response.status, json.loads(response.read()))
server.shutdown()
