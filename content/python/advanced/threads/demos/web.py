import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.request import urlopen


class Weather(BaseHTTPRequestHandler):
    def do_GET(self):
        time.sleep(0.3)  # A slow weather service.
        self.send_response(200)
        self.end_headers()
        self.wfile.write(f"{self.path[1:]}: dry".encode())

    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(("127.0.0.1", 0), Weather)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
stations = ["Harbour", "Museum", "Park", "Square"]
answers = {}


def ask(station):
    with urlopen(f"{base}/{station}", timeout=2) as response:
        answers[station] = response.read().decode()


workers = [threading.Thread(target=ask, args=(s,)) for s in stations]
start = time.monotonic()
for worker in workers:
    worker.start()
for worker in workers:
    worker.join()
took = time.monotonic() - start
for station in stations:
    print(answers[station])
print("four answers in less than the time of two:", took < 0.6)
server.shutdown()
