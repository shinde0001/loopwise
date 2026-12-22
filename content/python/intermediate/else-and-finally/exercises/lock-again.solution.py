def check(station, minutes, trips):
    print(f"{station}: unlocked")
    try:
        average = int(minutes) // int(trips)
    except ZeroDivisionError:
        print(f"{station}: no trips")
    except ValueError:
        print(f"{station}: bad data")
        return False
    else:
        print(f"{station}: {average} minutes per trip")
    finally:
        print(f"{station}: locked")
    return True


def report(count):
    for _ in range(count):
        station, minutes, trips = input().split(";")
        if not check(station, minutes, trips):
            return "Report stopped"
    return "Report complete"


print(report(int(input())))
