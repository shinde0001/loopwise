lazy = int(input())
scores = [int(n) for n in input().split()]

alarm = None
for month, right in enumerate(scores, start=1):
    if right < lazy:
        alarm = month
        break

if alarm is None:
    print("No alarm")
else:
    print("First alarm: month", alarm)
