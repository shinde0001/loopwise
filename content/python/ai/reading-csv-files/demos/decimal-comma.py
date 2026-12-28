# file: main.py
import pandas as pd

wrong = pd.read_csv("weather.csv", sep=";")
print(wrong["temperature"].dtype)

right = pd.read_csv("weather.csv", sep=";", decimal=",")
print(right["temperature"].dtype)
print(right["temperature"].tolist())
# file: weather.csv
station;temperature
Harbour;6,5
Hill Park;3,5
