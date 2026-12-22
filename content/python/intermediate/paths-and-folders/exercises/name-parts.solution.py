from pathlib import Path

path = Path(input())
kind = path.suffix.lower()
if kind == "":
    kind = "none"
print("File:", path.name)
print("Kind:", kind)
print("Folder:", path.parent)
