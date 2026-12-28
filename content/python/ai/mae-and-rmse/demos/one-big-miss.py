def report(name, misses):
    n = len(misses)
    mae = sum(abs(m) for m in misses) / n
    rmse = (sum(m * m for m in misses) / n) ** 0.5
    print(name, "MAE:", round(mae, 1), "RMSE:", round(rmse, 1))


report("A, even misses:   ", [20, 20, 20, 20, 20])
report("B, one big miss:  ", [0, 0, 0, 0, 100])
