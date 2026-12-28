# file: main.py
import pandas as pd

day = input()

df = pd.read_csv("counts.csv", header=None, names=["date", "station", "trips"])
print(f"Total: {df[df['date'] == day]['trips'].sum()}")
# file: counts.csv
2025-01-05,Harbour,183
2025-01-05,Hill Park,129
2025-01-06,Harbour,145
2025-01-06,Hill Park,93
2025-01-07,Harbour,151
