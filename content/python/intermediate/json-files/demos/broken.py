# file: main.py
import json

with open("settings.json", encoding="utf-8") as f:
    settings = json.load(f)
print(settings)
# file: settings.json
{
  "language": "en",
  "sound": true,
}
