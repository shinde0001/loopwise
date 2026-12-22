stations = input().split(";")
planned = input().split(";")
counted = input().split(";")

if len(stations) != len(planned) or len(stations) != len(counted):
    print("The lists do not fit.")
else:
    all_right = True
    for i, (station, plan, count) in enumerate(zip(stations, planned, counted), start=1):
        difference = int(count) - int(plan)
        if difference < 0:
            print(f"{i}. {station}: {-difference} missing")
            all_right = False
        elif difference > 0:
            print(f"{i}. {station}: {difference} too many")
            all_right = False
    if all_right:
        print("All as planned.")
