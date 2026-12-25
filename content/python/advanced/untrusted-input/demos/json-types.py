import json

for text in ['{"bikes": 3}', '{"bikes": "3"}', '{"bikes": true}', '{"bikes": 3.0}']:
    value = json.loads(text)["bikes"]
    print(text, type(value).__name__, isinstance(value, int))
