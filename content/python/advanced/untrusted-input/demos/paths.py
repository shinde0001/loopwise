# file: main.py
from pathlib import Path

base = Path("reports")
base.mkdir(exist_ok=True)
(base / "day.txt").write_text("trips today: 812\n")


def report_path(name):
    path = (base / name).resolve()
    if not path.is_relative_to(base.resolve()):
        return None
    return path


for name in ["day.txt", "../secret.txt", "../reports/day.txt"]:
    path = report_path(name)
    print(name, "->", "refused" if path is None else path.name)
# file: secret.txt
key=station-key-2026
