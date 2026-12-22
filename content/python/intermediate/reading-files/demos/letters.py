# file: main.py
with open("stations.txt", encoding="utf-8") as f:
    print(f.read().strip())

with open("stations.txt", encoding="latin-1") as f:
    print(f.read().strip())
# file: stations.txt
Café Corner
