total = 0

for slip in range(5):
    minutes = int(input("Minutes: "))
    total += minutes

print(f"\n5 trips, average {total / 5} minutes")
