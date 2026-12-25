import json
import socket
import threading
import time
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.error import HTTPError, URLError
from urllib.request import urlopen


class Weather(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/slow":
            time.sleep(0.5)  # The client gives up long before this.
            return
        if self.path == "/forecast":
            self.answer(200, json.dumps({"rain": [0, 2, 5]}))
        elif self.path == "/broken":
            self.answer(200, "rain: lots")
        elif self.path == "/busy":
            self.answer(503, json.dumps({"error": "too busy, try later"}))
        else:
            self.answer(404, json.dumps({"error": "no such path"}))

    def answer(self, code, text):
        self.send_response(code)
        self.end_headers()
        self.wfile.write(text.encode())

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Weather)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"

# A port where nobody listens: take a free one and give it back at once.
spare = socket.socket()
spare.bind(("127.0.0.1", 0))
down = f"http://127.0.0.1:{spare.getsockname()[1]}"
spare.close()


def rain(url):
    try:
        with urlopen(url, timeout=0.2) as response:
            return f"rain: {max(json.loads(response.read())['rain'])}"
    except HTTPError as error:
        return f"the service said {error.code}"
    except TimeoutError:
        return "too slow, gave up"
    except URLError as error:
        return f"no answer: {error.reason.strerror}"
    except json.JSONDecodeError:
        return "the answer is not JSON"


for url in [base + "/forecast", base + "/rain", base + "/busy", base + "/broken", down, base + "/slow"]:
    print(rain(url))
server.shutdown()
