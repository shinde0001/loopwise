# file: main.py
import pandas as pd

plain = pd.read_csv("totals.csv")
print(plain["trips"].dtype)
print(plain["trips"].tolist())

better = pd.read_csv("totals.csv", thousands=",")
print(better["trips"].dtype)
print(better["trips"].sum())
# file: totals.csv
station,trips
Harbour,"1,250"
Hill Park,"980"
