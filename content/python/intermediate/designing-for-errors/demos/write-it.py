def read_minutes(text):
    minutes = int(text)
    if minutes < 1:
        raise ValueError(f"at least 1 minute, not {minutes}")
    return minutes


def day_total(texts):
    total = 0
    for text in texts:
        total = total + read_minutes(text)
    return total


days = {"Monday": ["42", "8"], "Tuesday": ["30", "4x", "12"], "Wednesday": ["-5"]}
for day, texts in days.items():
    print(day, day_total(texts))
print("Report complete")
