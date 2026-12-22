from pathlib import Path

folder = Path("weeks")
folder.mkdir()
(folder / "week14.csv").write_text("Harbour,25\nPark,40\n", encoding="utf-8")
(folder / "week15.csv").write_text("Harbour,8\n", encoding="utf-8")

reports = Path("reports")
reports.mkdir(exist_ok=True)
for path in sorted(folder.glob("*.csv")):
    lines = path.read_text(encoding="utf-8").splitlines()
    minutes = sum(int(line.split(",")[1]) for line in lines)
    target = reports / f"{path.stem}.txt"
    target.write_text(f"{minutes} minutes\n", encoding="utf-8")

for path in sorted(reports.iterdir()):
    print(path, path.read_text(encoding="utf-8").strip())
