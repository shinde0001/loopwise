# file: main.py
import pandas as pd

station = input()

# The file partner.csv comes from a partner company. Read it correctly, then print,
# for example: Harbour: 6.5 degrees, 94 trips
# For a station that is not in the file, print: Unknown station
df = pd.read_csv("partner.csv")
print(df.shape)
# file: partner.csv
station;temperature;trips
Harbour;6,5;94
Station Square;6,5;132
Hill Park;3,5;49
