nodes = [
    ("Gemm", "photo", "hidden"),
    ("Relu", "hidden", "bent"),
    ("Gemm", "bent", "scores"),
]
layers = [
    ([[-1, -1, 1, 1], [1, 1, -1, -1]], [0, 0]),
    ([[3, 0], [0, 3]], [0, 1]),
]
values = {"photo": [1, 2, 9, 8]}
used = 0
for kind, before, after in nodes:
    numbers = values[before]
    if kind == "Relu":
        values[after] = [max(n, 0) for n in numbers]
    else:
        weights, bias = layers[used]
        used += 1
        result = []
        for row, extra in zip(weights, bias):
            total = extra
            for w, n in zip(row, numbers):
                total += w * n
            result.append(total)
        values[after] = result
    print(kind, values[after])
