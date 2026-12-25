# file: main.py
from pathlib import Path

base = Path("reports")
base.mkdir(exist_ok=True)
(base / "day.txt").write_text("trips today: 812\n")
(base / "week.txt").write_text("trips this week: 5120\n")


def report_path(name):
    # Give back the path of a report inside base, or None.
    path = base / name.replace("../", "")
    if not path.is_file():
        return None
    return path


while True:
    name = input()
    if name == "end":
        break
    path = report_path(name)
    if path is None:
        print("refused")
    else:
        print(path.read_text(), end="")
# file: secret.txt
key=station-key-2026
