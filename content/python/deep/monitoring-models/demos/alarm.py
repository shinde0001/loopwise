import random

rng = random.Random(0)
declined = []
for day in range(1, 31):
    base = 0.10 + (0.12 if day > 20 else 0)
    declined.append(round(base + rng.uniform(-0.04, 0.04), 2))


def alarm_days(values, limit, window):
    days = []
    for i in range(window - 1, len(values)):
        average = sum(values[i - window + 1:i + 1]) / window
        if average > limit:
            days.append(i + 1)
    return days


print("limit window  false alarms  days late")
for limit, window in [(0.11, 3), (0.14, 3), (0.18, 3), (0.22, 3), (0.14, 1), (0.14, 7)]:
    days = alarm_days(declined, limit, window)
    false = [d for d in days if d <= 20]
    real = [d for d in days if d > 20]
    late = real[0] - 21 if real else "never"
    print(f"{limit:5.2f} {window:6} {len(false):13} {late:>10}")
