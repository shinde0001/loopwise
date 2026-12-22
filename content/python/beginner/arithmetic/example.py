# A long trip, shown in hours and minutes.
minutes = 135
hours = minutes // 60
rest = minutes % 60

print(f"The clock says: {minutes} minutes")
print(f"For people: {hours} h {rest} min")
print(f"As one number: {minutes / 60} hours")
print(f"Price: {minutes * 15 + 100} cents")
