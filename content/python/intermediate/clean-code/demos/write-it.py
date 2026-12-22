def calc(a, b):
    x = 0
    for i in a:
        if i >= b:
            x = x + 1
    return x


print(calc([12, 45, 30, 8], 30))
