import pandas as pd

table = pd.DataFrame({
    "station": ["Harbour", "Harbour", "Harbour", "Hill Park", "Hill Park", "Hill Park"],
    "temperature": [8, 9, 11, None, None, None],
    "trips": [101, 110, 128, 60, 66, 71],
})

kept = table.dropna()
print("Rows before:", len(table), "after:", len(kept))
print("Stations left:", sorted(kept["station"].unique()))
