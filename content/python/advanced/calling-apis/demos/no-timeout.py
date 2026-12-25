import json
import threading
import time
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.request import urlopen


class Weather(BaseHTTPRequestHandler):
    def do_GET(self):
        time.sleep(0.5)  # A slow day at the weather office.
        self.send_response(200)
        self.end_headers()
        self.wfile.write(json.dumps({"rain": [3]}).encode())

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Weather)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/forecast"
start = time.monotonic()
with urlopen(url) as response:
    print(json.loads(response.read()))
print("waited at least 0.5 seconds:", time.monotonic() - start >= 0.5)
server.shutdown()
