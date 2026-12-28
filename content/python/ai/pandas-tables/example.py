import pandas as pd

df = pd.DataFrame({
    "station": ["Harbour", "Harbour", "Hill Park", "Hill Park"],
    "weather": ["sunny", "rain", "sunny", "rain"],
    "trips": [183, 99, 129, 48],
})

busy = df[df["trips"] > 100]
print(busy.to_string())
print(df.groupby("weather")["trips"].mean().to_string())
df["busy"] = df["trips"] > 100
print(df.sort_values("trips", ascending=False).to_string())
