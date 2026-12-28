# file: main.py
import pandas as pd

wrong = pd.read_csv("counts.csv")
print(wrong.shape)
print(wrong.columns.tolist())

right = pd.read_csv("counts.csv", header=None, names=["date", "station", "trips"])
print(right.shape)
print(right["trips"].tolist())
# file: counts.csv
2025-01-05,Harbour,183
2025-01-05,Hill Park,129
2025-01-06,Harbour,145
