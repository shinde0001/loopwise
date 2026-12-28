n, k = (int(v) for v in input().split())
start = 0
for number in range(k):
    size = n // k + (1 if number < n % k else 0)
    places = list(range(start, start + size))
    print(f"Fold {number + 1}:", *places)
    print("Train:", n - size)
    start += size
