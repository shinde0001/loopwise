import pandas as pd

rows = [
    ["2025-01-05", "Harbour", "sunny", 7, 183],
    ["2025-01-05", "Station Square", "sunny", 7, 196],
    ["2025-01-05", "Hill Park", "sunny", 7, 129],
    ["2025-01-06", "Harbour", "cloudy", 6, 145],
    ["2025-01-06", "Station Square", "cloudy", 6, 192],
    ["2025-01-06", "Hill Park", "cloudy", 6, 93],
    ["2025-01-07", "Harbour", "cloudy", 8, 151],
    ["2025-01-07", "Station Square", "cloudy", 8, 196],
    ["2025-01-07", "Hill Park", "cloudy", 8, 111],
    ["2025-01-08", "Harbour", "rain", 6, 99],
    ["2025-01-08", "Station Square", "rain", 6, 134],
    ["2025-01-08", "Hill Park", "rain", 6, 48],
]
df = pd.DataFrame(rows, columns=["date", "station", "weather", "temperature", "trips"])
weather = input()

# Print the two best rows of this weather, then the mean.
# Example for sunny:
# Station Square 196
# Harbour 183
# Mean 169.3
# For a weather that is not in the table: No such weather
print(weather)
