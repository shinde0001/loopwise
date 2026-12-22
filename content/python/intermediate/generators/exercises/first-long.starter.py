def long_rides(texts, limit):
    found = []
    for text in texts:
        found.append(int(text))
    return found


limit = int(input())
rides = long_rides(input().split(), limit)
