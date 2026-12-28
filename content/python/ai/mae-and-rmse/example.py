y = [200, 310, 150, 420, 260]
better = [205, 300, 155, 410, 265]
lazy = [268] * 5


def mae_of(answers, truth):
    total = 0
    for a, t in zip(answers, truth):
        total += abs(a - t)
    return total / len(truth)


def rmse_of(answers, truth):
    total = 0
    for a, t in zip(answers, truth):
        total += (a - t) ** 2
    return (total / len(truth)) ** 0.5


print("lazy:   MAE", round(mae_of(lazy, y), 1), "RMSE", round(rmse_of(lazy, y), 1))
print("better: MAE", round(mae_of(better, y), 1), "RMSE", round(rmse_of(better, y), 1))
