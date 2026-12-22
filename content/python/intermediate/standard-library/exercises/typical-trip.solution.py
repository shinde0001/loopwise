from statistics import mean, median

words = input().split()
minutes = []
for word in words:
    try:
        minutes.append(int(word))
    except ValueError:
        print("Ignored:", word)

if minutes:
    print(f"Average {mean(minutes):.1f}, middle {median(minutes):.1f}")
else:
    print("No trips")
