def f(l):
    t = 0
    for x in l:
        if x[1] > 30:
            t = t + 100 + (x[1] - 30) * 10
    t2 = 0
    for x in l:
        if x[1] > 30:
            t2 = t2 + 1
    print(t)
    print(t2)


f([("Mira", 45), ("Jo", 20), ("Ben", 31)])
