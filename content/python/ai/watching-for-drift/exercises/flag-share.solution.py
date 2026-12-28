last = [int(n) for n in input().split()]
now = [int(n) for n in input().split()]

last_share = sum(last) / len(last)
now_share = sum(now) / len(now)
print(f"Last month: {last_share * 100:.0f}%")
print(f"This month: {now_share * 100:.0f}%")
if now_share > 0 and now_share >= 2 * last_share:
    print("Look at the inputs")
