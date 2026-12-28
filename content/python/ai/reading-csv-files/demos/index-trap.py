# file: main.py
import pandas as pd

df = pd.DataFrame({"station": ["Harbour", "Hill Park"], "trips": [183, 129]})
df.to_csv("with_index.csv")
df.to_csv("without_index.csv", index=False)
print(open("with_index.csv", encoding="utf-8").read(), end="")
print(open("without_index.csv", encoding="utf-8").read(), end="")
print(pd.read_csv("with_index.csv").columns.tolist())
