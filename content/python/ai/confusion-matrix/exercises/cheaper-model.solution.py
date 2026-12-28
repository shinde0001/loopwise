y = input().split()
first = input().split()
second = input().split()
false_price, missed_price = [int(v) for v in input().split()]


def cost(answers):
    total = 0
    for i in range(len(y)):
        if answers[i] == "1" and y[i] == "0":
            total += false_price
        if answers[i] == "0" and y[i] == "1":
            total += missed_price
    return total


c1 = cost(first)
c2 = cost(second)
print(f"Model 1: {c1}")
print(f"Model 2: {c2}")
if c2 < c1:
    print("Choose: model 2")
else:
    print("Choose: model 1")
