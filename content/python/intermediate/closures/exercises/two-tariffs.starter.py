def make_price(per_minute):
    pass


member = make_price(10)
visitor = make_price(15)

for _ in range(int(input())):
    kind, text = input().split()
    minutes = int(text)
    print(minutes)
