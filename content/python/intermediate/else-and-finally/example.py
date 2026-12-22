def check_station(station, text):
    print(station, "unlocked")
    try:
        minutes, trips = text.split(";")
        average = int(minutes) // int(trips)
    except ValueError:
        print("  cannot read:", text)
    except ZeroDivisionError:
        print("  no trips today")
    else:
        print("  average:", average, "minutes")
        return True
    finally:
        print(station, "locked")
    return False


reports = {"Harbour": "40;8", "Park": "0;0", "Mill": "4x;2"}
good = 0
for station, text in reports.items():
    if check_station(station, text):
        good = good + 1
print(good, "of", len(reports), "stations have an average")
