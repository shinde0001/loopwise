# file: main.py
def read_lines(name):
    try:
        with open(name, encoding="utf-8") as f:
            return f.read().splitlines()
    except FileNotFoundError:
        print(f"There is no file {name}.")
        return []


for name in ["saturday.txt", "sunday.txt"]:
    print(name, len(read_lines(name)))
# file: saturday.txt
7;Harbour;25
12;Park;40
