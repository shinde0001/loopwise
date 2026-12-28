import pandas as pd

text = "date,station,trips\n2025-01-05,Harbour,183\n2025-01-05,Hill Park,129\n2025-01-06,Harbour,145\n"
with open("small.csv", "w", encoding="utf-8") as f:
    f.write(text)

df = pd.read_csv("small.csv", parse_dates=["date"])
print(df.shape)
for name, kind in df.dtypes.items():
    print(name, kind)
print(df["date"].dt.day_name().tolist())

df.to_csv("copy.csv", index=False)
print(open("copy.csv", encoding="utf-8").read(), end="")
