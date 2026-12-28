import pandas as pd

df = pd.DataFrame({
    "weather": ["rain", "sunny", "rain", "cloudy", "rain"],
    "temperature": [6, 7, 3, 6, 5],
    "trips": [94, 183, 86, 145, 92],
})

print(df["weather"].value_counts().to_dict())
print(df.describe().round(1).to_string())
print(round(df["temperature"].corr(df["trips"]), 2))
