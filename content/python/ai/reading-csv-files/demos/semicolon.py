# file: main.py
import pandas as pd

wrong = pd.read_csv("partner.csv")
print(wrong.shape)
print(wrong.columns.tolist())

right = pd.read_csv("partner.csv", sep=";")
print(right.shape)
print(right.columns.tolist())
# file: partner.csv
station;trips
Harbour;183
Hill Park;129
