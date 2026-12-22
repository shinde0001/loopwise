from pathlib import Path

folder = Path("weeks")
path = folder / "week14.csv"
before = path.exists()
folder.mkdir()
path.write_text("7,25\n", encoding="utf-8")
after = path.exists()
print(before, after)
