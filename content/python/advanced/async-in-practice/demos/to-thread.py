import asyncio
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.request import urlopen


class Weather(BaseHTTPRequestHandler):
    def do_GET(self):
        time.sleep(0.2)  # A slow weather service.
        self.send_response(200)
        self.end_headers()
        self.wfile.write(f"{self.path[1:]}: dry".encode())

    def log_message(self, *args):
        pass


def fetch(url):
    with urlopen(url, timeout=2) as response:
        return response.read().decode()


async def main(base):
    limit = asyncio.Semaphore(4)

    async def ask(station):
        async with limit:
            return await asyncio.to_thread(fetch, f"{base}/{station}")

    start = time.monotonic()
    stations = ["Harbour", "Museum", "Park", "Lake"]
    answers = await asyncio.gather(*[ask(s) for s in stations])
    print(answers)
    took = time.monotonic() - start
    print("four answers in less than the time of two:", took < 0.4)


server = ThreadingHTTPServer(("127.0.0.1", 0), Weather)
threading.Thread(target=server.serve_forever, daemon=True).start()
asyncio.run(main(f"http://127.0.0.1:{server.server_port}"))
server.shutdown()
