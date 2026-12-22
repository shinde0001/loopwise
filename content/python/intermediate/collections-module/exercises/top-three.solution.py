from collections import Counter

names = [part.strip() for part in input().split(";") if part.strip()]

for station, number in Counter(names).most_common(3):
    print(f"{station}: {number}")
if not names:
    print("No trips.")
