text = input().strip()

if not text.isdigit() or int(text) == 0:
    print("Not a size")
else:
    n = int(text)
    halvings = 0
    left = n
    while left > 1:
        left = left // 2
        halvings += 1
    print(f"{n}: {halvings} halvings")
