# file: main.py
import pandas as pd

df = pd.read_csv("counts.csv")
print(df["trips"].dtype)
print(df["trips"].tolist())

df["trips"] = pd.to_numeric(df["trips"], errors="coerce")
print(df["trips"].dtype)
print(df["trips"].sum())
# file: counts.csv
station,trips
Harbour,183
Hill Park,129
Station Square,none yet
