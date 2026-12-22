# file: main.py
import json

kind, cents = input().split(";")

with open("prices.json", encoding="utf-8") as f:
    data = json.load(f)

try:
    data["prices"][kind] = int(cents)
except ValueError:
    print(f"Not a price: {cents}")
else:
    data["changes"] += 1
    text = json.dumps(data, indent=2, ensure_ascii=False)
    with open("prices.json", "w", encoding="utf-8") as f:
        f.write(text)

with open("prices.json", encoding="utf-8") as f:
    print(f.read())
# file: prices.json
{
  "place": "Café Corner",
  "prices": {
    "city": 15,
    "cargo": 40
  },
  "changes": 2
}
