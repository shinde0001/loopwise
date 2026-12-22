trips = [42, 118, 7]

slow = []
for m in trips:
    if m > 10:
        slow.append(m * 15)

fast = [m * 15 for m in trips if m > 10]
print(slow == fast)
