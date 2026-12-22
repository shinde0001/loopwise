from pathlib import Path

path = Path("reports/2026/week14.csv")
print(path.name)
print(path.stem)
print(path.suffix)
print(path.parent)
print(path.with_suffix(".json"))
print(path.exists())
