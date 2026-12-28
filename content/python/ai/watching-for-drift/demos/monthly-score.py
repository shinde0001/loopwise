right_per_month = [41, 40, 41, 39, 36, 33]
lazy = 38

for month, right in enumerate(right_per_month, start=1):
    if right < lazy:
        print(f"month {month}: {right} of 50 - below the lazy answer, ALARM")
    else:
        print(f"month {month}: {right} of 50 - fine")
