total = int(input())
test = int(input())
val = int(input())

train = total - test - val
if train <= 0:
    print("too few pictures")
else:
    print(f"train {train} ({100 * train / total:.0f}%), val {val} ({100 * val / total:.0f}%), test {test} ({100 * test / total:.0f}%)")
