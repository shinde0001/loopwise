# file: main.py
import pandas as pd

plain = pd.read_csv("counts.csv")
print(plain["trips"].dtype, plain["trips"].isna().sum())

better = pd.read_csv("counts.csv", na_values=["-", "unknown"])
print(better["trips"].dtype, better["trips"].isna().sum())
print(better["trips"].tolist())
# file: counts.csv
station,trips
Harbour,183
Hill Park,-
Station Square,unknown
Harbour,
