# file: main.py
with open("names.txt", encoding="utf-8") as source, open("names.txt", "w", encoding="utf-8") as target:
    for line in source:
        target.write(line.upper())

with open("names.txt", encoding="utf-8") as f:
    print(repr(f.read()))
# file: names.txt
Harbour
Park
