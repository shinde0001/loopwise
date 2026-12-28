# file: main.py
import pandas as pd

station = input()

df = pd.read_csv("partner.csv", sep=";", decimal=",")
rows = df[df["station"] == station]
if len(rows) == 0:
    print("Unknown station")
else:
    row = rows.iloc[0]
    print(f"{station}: {row['temperature']} degrees, {row['trips']} trips")
# file: partner.csv
station;temperature;trips
Harbour;6,5;94
Station Square;6,5;132
Hill Park;3,5;49
