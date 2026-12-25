import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.error import HTTPError
from urllib.parse import parse_qs, urlencode, urlsplit
from urllib.request import urlopen

RAIN = {"Riverside": [0, 2, 5], "Old Mill": [1, 1, 0], "Rock & Pool": [4, 7]}


class Weather(BaseHTTPRequestHandler):
    def do_GET(self):
        parts = urlsplit(self.path)
        city = parse_qs(parts.query).get("city", [""])[0]
        if parts.path == "/forecast" and city in RAIN:
            self.answer(200, {"city": city, "rain": RAIN[city]})
        else:
            self.answer(404, {"error": "unknown city"})

    def answer(self, code, data):
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Weather)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"

city = input()
url = f"{base}/forecast?" + urlencode({"city": city})
try:
    with urlopen(url, timeout=2) as response:
        forecast = json.loads(response.read())
    print(f"{forecast['city']}: at most {max(forecast['rain'])} mm")
except HTTPError:
    print(f"no forecast for {city}")
server.shutdown()
