# Two plans for moving bikes. The world answers each try with the hires of that day.
table = {"morning": [10, 12, 11], "evening": [14, 15, 13]}

for plan in ["morning", "evening"]:
    total = 0
    for day in range(3):
        total += table[plan][day]
    print(f"{plan}: {total} hires in 3 days, {total / 3:.1f} a day")
