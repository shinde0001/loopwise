count = int(input())
for _ in range(count):
    station, minutes, trips = input().split(";")
    print(f"{station}: unlocked")
    average = int(minutes) // int(trips)
    print(f"{station}: {average} minutes per trip")
    print(f"{station}: locked")
print("Report complete")
