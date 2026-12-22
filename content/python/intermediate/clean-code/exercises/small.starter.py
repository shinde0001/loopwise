def run():
    d = {}
    for i in range(int(input())):
        x = input().split(";")
        if x[0] in d:
            d[x[0]] = d[x[0]] + int(x[1])
        else:
            d[x[0]] = int(x[1])
    for k in d:
        print(k + " " + str(d[k]))


run()
