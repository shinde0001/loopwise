from pathlib import Path

folder = Path("data")
folder.mkdir()
path = folder / "week.csv"
path.write_text("7,Harbour,25\n", encoding="utf-8")

with open(path, encoding="utf-8") as f:
    print(f.read(), end="")
