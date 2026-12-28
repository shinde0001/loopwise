train = [float(v) for v in input().split()]
val = [float(v) for v in input().split()]

best = val.index(max(val))
print(f"best epoch {best + 1}")
print(f"gap {train[best] - val[best]:.3f}")
