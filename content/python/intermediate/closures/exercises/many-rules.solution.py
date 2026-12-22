def make_check(limit):
    def check(value):
        return value > limit

    return check


limits = [int(text) for text in input().split()]
checks = [make_check(limit) for limit in limits]

for text in input().split():
    value = int(text)
    broken = [check(value) for check in checks]
    print(value, broken.count(True))
