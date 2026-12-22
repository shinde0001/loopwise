limits = [int(text) for text in input().split()]
checks = []
for limit in limits:
    def check(value):
        return value > limit

    checks.append(check)

for text in input().split():
    value = int(text)
    broken = [check(value) for check in checks]
    print(value, broken.count(True))
