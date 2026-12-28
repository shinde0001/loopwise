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
part = df[df["weather"] == weather]
if len(part) == 0:
    print("No such weather")
else:
    best = part.sort_values("trips", ascending=False).head(2)
    for _, row in best.iterrows():
        print(row["station"], row["trips"])
    print(f"Mean {part['trips'].mean():.1f}")
