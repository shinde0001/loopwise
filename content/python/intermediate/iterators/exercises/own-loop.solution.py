walker = iter(input().split())
rides = 0
total = 0

while True:
    try:
        text = next(walker)
    except StopIteration:
        break
    print("ride:", text)
    rides += 1
    total += int(text)

print(f"{rides} rides, {total} minutes")
