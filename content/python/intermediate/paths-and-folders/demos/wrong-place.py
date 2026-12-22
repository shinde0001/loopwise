from pathlib import Path

# The folder data, with one file in it.
Path("data").mkdir()
Path("data/week.csv").write_text("7,Harbour,25\n", encoding="utf-8")

with open("week.csv", encoding="utf-8") as f:
    print(f.read())
