from pathlib import Path

# This part puts the files into the folder. Leave it as it is.
folder = Path("weeks")
folder.mkdir()
for number in range(int(input())):
    name, numbers = input().split(";")
    text = numbers.replace(" ", "\n") + "\n"
    (folder / name).write_text(text, encoding="utf-8")

paths = sorted(folder.glob("*.csv"))
total = 0
for path in paths:
    with open(path, encoding="utf-8") as f:
        minutes = sum(int(line) for line in f if line.strip())
    print(f"{path.stem}: {minutes}")
    total += minutes

if paths:
    print(f"Together: {total}")
else:
    print("No weeks found.")
