# file: main.py
import json

STANDARD = {"language": "en", "max_minutes": 120}


def load_settings(name):
    settings = STANDARD.copy()
    try:
        with open(name, encoding="utf-8") as f:
            found = json.load(f)
    except FileNotFoundError:
        print(f"{name} is missing.")
        return settings
    except json.JSONDecodeError as e:
        print(f"{name} is broken, line {e.lineno}.")
        return settings
    if not isinstance(found, dict):
        print(f"{name} holds no settings.")
        return settings
    settings.update(found)
    return settings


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
