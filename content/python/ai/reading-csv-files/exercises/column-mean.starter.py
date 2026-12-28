# file: main.py
import pandas as pd

df = pd.read_csv("trips.csv")
column = input()

# Print the mean of this column with two places, for example: trips: 91.42
# For a name that is not a column of the file, print: No such column
print(column)
# file: trips.csv
date,station,weather,temperature,trips
2025-01-01,Harbour,rain,6,94
2025-01-01,Station Square,rain,6,132
2025-01-01,Hill Park,rain,6,51
2025-01-02,Harbour,rain,3,86
2025-01-02,Station Square,rain,3,107
2025-01-02,Hill Park,rain,3,49
2025-01-03,Harbour,rain,5,92
2025-01-03,Station Square,rain,5,138
2025-01-03,Hill Park,rain,5,51
2025-01-04,Harbour,rain,8,103
2025-01-04,Station Square,rain,8,143
2025-01-04,Hill Park,rain,8,51
