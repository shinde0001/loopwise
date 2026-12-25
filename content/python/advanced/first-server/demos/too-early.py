import http.client
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.request import urlopen


class Hasty(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.wfile.write(b"Park: 4 bikes")
        self.end_headers()

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Hasty)
threading.Thread(target=server.serve_forever, daemon=True).start()
try:
    urlopen(f"http://127.0.0.1:{server.server_port}/")
except http.client.BadStatusLine as error:
    print("The client cannot read the answer:")
    print(str(error).strip())
server.shutdown()
