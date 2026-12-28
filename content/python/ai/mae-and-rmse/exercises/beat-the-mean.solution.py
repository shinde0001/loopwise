y = [int(v) for v in input().split()]
p = [int(v) for v in input().split()]


def mae(answers):
    total = 0
    for i in range(len(y)):
        total += abs(answers[i] - y[i])
    return total / len(y)


lazy = [sum(y) / len(y)] * len(y)
model_error = mae(p)
lazy_error = mae(lazy)
print(f"Model: {model_error:.2f}")
print(f"Mean answer: {lazy_error:.2f}")
if model_error < lazy_error:
    print("Verdict: better than the mean answer")
else:
    print("Verdict: not better than the mean answer")
