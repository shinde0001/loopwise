from pathlib import Path

folder = Path("weeks")
folder.mkdir()
for name in ["week14.csv", "week9.csv", "notes.txt"]:
    (folder / name).write_text("", encoding="utf-8")

for path in sorted(folder.glob("*.csv")):
    print(path.name)
