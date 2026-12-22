def long_rides(texts, limit):
    for text in texts:
        minutes = int(text)
        if minutes > limit:
            yield minutes


limit = int(input())
rides = long_rides(input().split(), limit)
first = next(rides, None)
if first is None:
    print("no long ride")
else:
    print("first:", first)
    print("more:", len(list(rides)))
