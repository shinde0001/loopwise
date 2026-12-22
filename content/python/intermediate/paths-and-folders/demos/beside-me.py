# file: main.py
from pathlib import Path

here = Path(__file__).parent
text = (here / "stations.txt").read_text(encoding="utf-8")
print(text.splitlines())
# file: stations.txt
Harbour
Park
