from pathlib import Path

folder = Path("archive")
folder.mkdir()


def free_path(folder, name):
    path = folder / name
    first = path
    number = 2
    while path.exists():
        path = folder / f"{first.stem}-{number}{first.suffix}"
        number += 1
    return path


for number in range(int(input())):
    name, text = input().split(";")
    free_path(folder, name).write_text(text, encoding="utf-8")

for path in sorted(folder.iterdir()):
    print(path.name, "->", path.read_text(encoding="utf-8"))
