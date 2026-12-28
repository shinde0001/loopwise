minutes = [int(word) for word in input().split()]
price = [int(word) for word in input().split()]

found = 0
for per_minute in range(1, 51):
    fits = True
    for i in range(len(minutes)):
        if minutes[i] * per_minute != price[i]:
            fits = False
    if fits:
        found = per_minute
        break
if found:
    print(f"{found} cents per minute")
else:
    print("no single price fits")
