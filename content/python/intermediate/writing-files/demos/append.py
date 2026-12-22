# file: main.py
with open("log.txt", "a", encoding="utf-8") as f:
    f.write("Wednesday: 48 trips\n")

with open("log.txt", encoding="utf-8") as f:
    print(f.read(), end="")
# file: log.txt
Monday: 61 trips
Tuesday: 55 trips
