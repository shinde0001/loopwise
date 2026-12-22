from pathlib import Path

folder = Path("weeks")
folder.mkdir(exist_ok=True)
(folder / "week14.csv").write_text("7,25\n12,40\n", encoding="utf-8")
(folder / "week15.csv").write_text("9,8\n", encoding="utf-8")
(folder / "notes.txt").write_text("Call Sam.\n", encoding="utf-8")

for path in sorted(folder.glob("*.csv")):
    with open(path, encoding="utf-8") as f:
        trips = len(f.readlines())
    print(path.name, "|", path.stem, "|", trips)

report = folder / "report.txt"
print(report.exists(), report.parent)
