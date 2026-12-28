y = [int(v) for v in input().split()]
p = [int(v) for v in input().split()]

total_abs = 0
total_square = 0
biggest = 0
where = 1
for i in range(len(y)):
    miss = abs(p[i] - y[i])
    total_abs += miss
    total_square += miss * miss
    if miss > biggest:
        biggest = miss
        where = i + 1

mae = total_abs / len(y)
rmse = (total_square / len(y)) ** 0.5
print(f"MAE: {mae:.2f}")
print(f"RMSE: {rmse:.2f}")
print(f"Biggest miss: {biggest} (house {where})")
if rmse > 1.25 * mae:
    print("Verdict: a few big misses")
else:
    print("Verdict: even misses")
