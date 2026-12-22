in_repair = [12, 7, 31, 4, 18]
bike = int(input())

if bike in in_repair:
    print(f"Bike {bike}: in repair")
else:
    print(f"Bike {bike}: free")
print(f"Bikes in repair: {len(in_repair)}")
