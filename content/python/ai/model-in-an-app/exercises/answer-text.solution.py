chance = float(input())
threshold = float(input())

percent = round(chance * 100)
if chance >= threshold:
    print("chance", percent, "percent: call this member")
else:
    print("chance", percent, "percent: no call needed")
