import asyncio
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.request import urlopen


class Weather(BaseHTTPRequestHandler):
    def do_GET(self):
        time.sleep(0.2)
        self.send_response(200)
        self.end_headers()
        self.wfile.write(b"dry")

    def log_message(self, *args):
        pass


async def ask(url):
    with urlopen(url, timeout=2) as response:  # Blocks the event loop.
        return response.read().decode()


async def main(url):
    start = time.monotonic()
    await asyncio.gather(ask(url), ask(url), ask(url))
    print("took at least 0.6 seconds:", time.monotonic() - start >= 0.6)


server = ThreadingHTTPServer(("127.0.0.1", 0), Weather)
threading.Thread(target=server.serve_forever, daemon=True).start()
asyncio.run(main(f"http://127.0.0.1:{server.server_port}/"))
server.shutdown()
