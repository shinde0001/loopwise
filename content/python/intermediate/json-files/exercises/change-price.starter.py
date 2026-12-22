# file: main.py
import json

kind, cents = input().split(";")

with open("prices.json", encoding="utf-8") as f:
    data = json.load(f)

# Change the data and save it here.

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
