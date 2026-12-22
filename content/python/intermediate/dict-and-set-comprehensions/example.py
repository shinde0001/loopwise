codes = {"Harbour": "HB", "Park": "PK", "Old Mill": "OM"}
trips = [{"code": "PK", "minutes": 42}, {"code": "HB", "minutes": 8}, {"code": "PK", "minutes": 65}]

names = {code: name for name, code in codes.items()}
print(len(names) == len(codes))

used = {trip["code"] for trip in trips}
unused = [name for name, code in codes.items() if code not in used]

print([names[code] for code in sorted(used)])
print(unused)
