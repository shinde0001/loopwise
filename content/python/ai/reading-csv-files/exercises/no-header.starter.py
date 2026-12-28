# file: main.py
import pandas as pd

day = input()

# The file counts.csv has no header line. Its columns are date, station, trips.
# Print the total trips of all stations on the given day, for example: Total: 312
df = pd.read_csv("counts.csv")
print(df.shape)
# file: counts.csv
2025-01-05,Harbour,183
2025-01-05,Hill Park,129
2025-01-06,Harbour,145
2025-01-06,Hill Park,93
2025-01-07,Harbour,151
