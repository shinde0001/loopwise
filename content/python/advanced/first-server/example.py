import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.request import urlopen


class StationDesk(BaseHTTPRequestHandler):
    def do_GET(self):
        body = "Harbour: 7 bikes".encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/plain")
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), StationDesk)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/stations/Harbour"
with urlopen(url) as response:
    print(response.status, response.headers["Content-Type"])
    print(response.read().decode())
server.shutdown()
