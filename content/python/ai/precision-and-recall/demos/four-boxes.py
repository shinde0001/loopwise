y = [1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
p = [1, 1, 0, 1, 1, 0, 0, 0, 0, 0]

tp = fp = fn = tn = 0
for i in range(len(y)):
    if p[i] == 1 and y[i] == 1:
        tp += 1
    elif p[i] == 1 and y[i] == 0:
        fp += 1
    elif p[i] == 0 and y[i] == 1:
        fn += 1
    else:
        tn += 1

print("right alarms:", tp, "false alarms:", fp)
print("missed leavers:", fn, "quiet and right:", tn)
print("precision:", tp, "of", tp + fp, "=", round(tp / (tp + fp), 2))
print("recall:", tp, "of", tp + fn, "=", round(tp / (tp + fn), 2))
