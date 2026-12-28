def unit(v):
    length = sum(x * x for x in v) ** 0.5
    return [x / length for x in v]


question = unit([3, 4])
page = unit([8, 6])
print(question, page)
print(round(sum(x * y for x, y in zip(question, page)), 2))
