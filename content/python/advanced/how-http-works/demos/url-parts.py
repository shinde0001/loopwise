from urllib.parse import parse_qs, urlsplit

url = "http://127.0.0.1:8000/trips?station=Park&day=3"
parts = urlsplit(url)
print(parts.scheme)
print(parts.hostname)
print(parts.port)
print(parts.path)
print(parse_qs(parts.query))
