# file: main.py
import pandas as pd

df = pd.read_csv("trips.csv")
busy = df[df["trips"] > 150]
busy.to_csv("busy.csv", index=False)
print(busy.shape)
print(pd.read_csv("busy.csv").shape)
# file: trips.csv
date,station,weather,temperature,trips
2025-01-05,Harbour,sunny,7,183
2025-01-05,Station Square,sunny,7,196
2025-01-05,Hill Park,sunny,7,129
2025-01-06,Harbour,cloudy,6,145
2025-01-06,Station Square,cloudy,6,192
2025-01-06,Hill Park,cloudy,6,93
