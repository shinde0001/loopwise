days = int(input())
week = 0

for day in range(1, days + 1):
    today = 0
    while True:
        answer = input().strip()
        if answer == "stop":
            break
        today += int(answer)
    print(f"Day {day}: {today}")
    week += today

print(f"Week: {week}")
