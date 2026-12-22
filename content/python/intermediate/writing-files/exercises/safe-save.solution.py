# file: main.py
import os

count = int(input())
line = ""

try:
    with open("prices.new", "w", encoding="utf-8") as f:
        for number in range(count):
            line = input()
            kind, cents = line.split(";")
            f.write(f"{kind};{int(cents)}\n")
except ValueError:
    print(f"Not saved, bad line: {line}")
else:
    os.replace("prices.new", "prices.txt")

with open("prices.txt", encoding="utf-8") as f:
    print(f.read(), end="")
# file: prices.txt
city;15
cargo;40
electric;30
