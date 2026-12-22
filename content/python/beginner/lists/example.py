stations = ["Harbour", "Market", "Old Town", "Park", "Pier"]

print(f"We have {len(stations)} stations.")
print(f"The first one is {stations[0]}.")
print(f"The last one is {stations[-1]}.")

wanted = "Park"
if wanted in stations:
    print(f"You can return the bike at {wanted}.")
else:
    print(f"There is no station at {wanted}.")
