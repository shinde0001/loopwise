def split_minutes(minutes):
    return minutes // 60, minutes % 60


trips = int(input())
total = 0
for trip in range(trips):
    minutes = int(input())
    total += minutes
    hours, rest = split_minutes(minutes)
    print(f"{hours} h {rest} min")
hours, rest = split_minutes(total)
print(f"Total: {hours} h {rest} min")
