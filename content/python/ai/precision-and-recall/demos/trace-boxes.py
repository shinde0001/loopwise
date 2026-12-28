y = [1, 0, 1]
p = [1, 1, 0]
tp = 0
fp = 0
fn = 0
for i in range(3):
    if p[i] == 1 and y[i] == 1:
        tp += 1
    if p[i] == 1 and y[i] == 0:
        fp += 1
    if p[i] == 0 and y[i] == 1:
        fn += 1
print(tp, fp, fn)
