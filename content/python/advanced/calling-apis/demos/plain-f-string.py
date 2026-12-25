import http.client
from urllib.request import urlopen

city = "Old Mill"
try:
    urlopen(f"http://127.0.0.1:8000/forecast?city={city}")
except http.client.InvalidURL as error:
    print(error)
