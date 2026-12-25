from urllib.parse import quote, urlencode

print(urlencode({"city": "Old Mill", "hours": 3}))
print(urlencode({"note": "rain & wind"}))
print(quote("Old Mill"))
