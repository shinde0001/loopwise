codes = {"Harbour": "HB", "Park": "PK", "Old Mill": "OM", "Market": "MK", "Zoo": "ZO"}

wanted = input().strip().upper()

names = {code: name for name, code in codes.items()}

if wanted in names:
    print(names[wanted])
else:
    print(f"No station with the code {wanted}.")
