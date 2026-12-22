from pathlib import Path

folder = Path("archive")
folder.mkdir()


def free_path(folder, name):
    return folder / name


for number in range(int(input())):
    name, text = input().split(";")
    free_path(folder, name).write_text(text, encoding="utf-8")

for path in sorted(folder.iterdir()):
    print(path.name, "->", path.read_text(encoding="utf-8"))
