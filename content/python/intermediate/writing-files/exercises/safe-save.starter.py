# file: main.py
count = int(input())

with open("prices.txt", "w", encoding="utf-8") as f:
    for number in range(count):
        kind, cents = input().split(";")
        f.write(f"{kind};{int(cents)}\n")

with open("prices.txt", encoding="utf-8") as f:
    print(f.read(), end="")
# file: prices.txt
city;15
cargo;40
electric;30
