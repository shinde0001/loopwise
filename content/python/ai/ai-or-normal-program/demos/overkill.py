minutes = [3, 8, 12, 20]
price = [30, 80, 120, 200]

# Learning: try every price per minute from 1 to 30, keep the first one with no mistakes.
tries = 0
learned = 0
for per_minute in range(1, 31):
    tries += 1
    wrong = 0
    for i in range(len(minutes)):
        if minutes[i] * per_minute != price[i]:
            wrong += 1
    if wrong == 0:
        learned = per_minute
        break
print("learned:", learned, "cents per minute, after", tries, "tries")

# Writing: Noor knows the price list.
print("written: 10 cents per minute, after 0 tries")
