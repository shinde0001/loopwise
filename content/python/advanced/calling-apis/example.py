import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import urlencode
from urllib.request import urlopen


class Weather(BaseHTTPRequestHandler):
    def do_GET(self):
        body = json.dumps({"path": self.path, "rain": [0, 2, 5]}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Weather)
threading.Thread(target=server.serve_forever, daemon=True).start()
query = urlencode({"city": "Old Mill", "hours": 3})
url = f"http://127.0.0.1:{server.server_port}/forecast?{query}"
with urlopen(url, timeout=2) as response:
    forecast = json.loads(response.read())
print(forecast["path"])
print("heavy rain soon:", max(forecast["rain"]) >= 5)
server.shutdown()
