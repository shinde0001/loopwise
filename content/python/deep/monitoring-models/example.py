def moving_average(values, window):
    return [sum(values[i - window + 1:i + 1]) / window for i in range(window - 1, len(values))]


declined = [0.10, 0.12, 0.09, 0.11, 0.20, 0.24, 0.25, 0.23]
for day, average in enumerate(moving_average(declined, 3), start=3):
    flag = " ALARM" if average > 0.15 else ""
    print(f"day {day}: {average:.2f}{flag}")
