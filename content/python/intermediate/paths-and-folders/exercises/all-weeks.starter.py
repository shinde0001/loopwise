from pathlib import Path

# This part puts the files into the folder. Leave it as it is.
folder = Path("weeks")
folder.mkdir()
for number in range(int(input())):
    name, numbers = input().split(";")
    text = numbers.replace(" ", "\n") + "\n"
    (folder / name).write_text(text, encoding="utf-8")

# Your part: go through all .csv files of the folder.
