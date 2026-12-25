import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.error import HTTPError
from urllib.request import Request, urlopen

bookings = {1: "Museum"}
next_number = 2


class Bookings(BaseHTTPRequestHandler):
    def read_json(self):
        length = int(self.headers["Content-Length"])
        return json.loads(self.rfile.read(length))

    def answer(self, code, data=None):
        self.send_response(code)
        self.end_headers()
        if data is not None:
            self.wfile.write(json.dumps(data).encode())

    def do_POST(self):
        global next_number
        bookings[next_number] = self.read_json()["station"]
        self.answer(201, {"number": next_number})
        next_number += 1

    def do_PUT(self):
        number = int(self.path.split("/")[-1])
        bookings[number] = self.read_json()["station"]
        self.answer(200, {"number": number})

    def do_DELETE(self):
        number = int(self.path.split("/")[-1])
        if number in bookings:
            del bookings[number]
            self.answer(204)
        else:
            self.answer(404, {"error": "no such booking"})

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Bookings)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"


def send(method, path, data=None):
    body = json.dumps(data).encode() if data is not None else None
    try:
        response = urlopen(Request(base + path, data=body, method=method))
    except HTTPError as error:
        response = error
    text = response.read().decode()
    print(method, path, "->", response.status, text)


send("POST", "/bookings", {"station": "Park"})
send("POST", "/bookings", {"station": "Park"})
send("PUT", "/bookings/1", {"station": "Harbour"})
send("PUT", "/bookings/1", {"station": "Harbour"})
send("DELETE", "/bookings/1")
send("DELETE", "/bookings/1")
print(bookings)
server.shutdown()
