# file: main.py
import json

STANDARD = {"language": "en", "max_minutes": 120}


def load_settings(name):
    with open(name, encoding="utf-8") as f:
        return json.load(f)


settings = load_settings(input())
for key in STANDARD:
    print(f"{key}: {settings[key]}")
# file: harbour.json
{
  "language": "de",
  "max_minutes": 90
}
# file: park.json
{
  "language": "fr"
}
# file: museum.json
{
  "language": "en",
  "max_minutes": 60,
}
# file: market.json
["en", 60]
