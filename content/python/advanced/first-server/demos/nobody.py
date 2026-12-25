from urllib.request import urlopen

# Nobody listens at port 8000 yet.
with urlopen("http://127.0.0.1:8000/stations/Harbour") as response:
    print(response.read().decode())
