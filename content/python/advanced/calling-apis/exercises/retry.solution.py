import json
import socket
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError, URLError
from urllib.request import urlopen

calls = {}


class Weather(BaseHTTPRequestHandler):
    def do_GET(self):
        calls[self.path] = calls.get(self.path, 0) + 1
        seen = calls[self.path]
        if self.path == "/slow" or (self.path == "/slow-once" and seen == 1):
            time.sleep(0.5)  # The client gives up long before this.
            return
        if self.path == "/busy" or (self.path == "/flaky" and seen <= 2):
            self.answer(503, json.dumps({"error": "too busy, try later"}))
        elif self.path in ["/forecast", "/flaky", "/slow-once"]:
            self.answer(200, json.dumps({"rain": [0, 2, 5]}))
        elif self.path == "/broken":
            self.answer(200, "rain: lots")
        else:
            self.answer(404, json.dumps({"error": "no such path"}))

    def answer(self, code, text):
        self.send_response(code)
        self.end_headers()
        self.wfile.write(text.encode())

    def log_message(self, *args):
        pass


# This server answers several requests at once, so a slow one holds up no other.
server = ThreadingHTTPServer(("127.0.0.1", 0), Weather)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
spare = socket.socket()
spare.bind(("127.0.0.1", 0))
down = f"http://127.0.0.1:{spare.getsockname()[1]}"
spare.close()

def ask(url):
    try:
        with urlopen(url, timeout=0.2) as response:
            return f"rain: {max(json.loads(response.read())['rain'])}"
    except HTTPError as error:
        return f"the service said {error.code}"
    except TimeoutError:
        return "too slow"
    except URLError:
        return "no answer"
    except json.JSONDecodeError:
        return "the answer is not JSON"


def ask_with_retries(url, tries=3):
    failed = []
    for attempt in range(1, tries + 1):
        result = ask(url)
        if result not in ["the service said 503", "too slow"]:
            return " / ".join(failed + [result])
        failed.append(f"try {attempt}: {result}")
        time.sleep(0.05 * attempt)
    return " / ".join(failed + [f"gave up after {tries} tries"])


while True:
    name = input()
    if name == "end":
        break
    url = down if name == "down" else f"{base}/{name}"
    print(name, "->", ask_with_retries(url))
server.shutdown()
