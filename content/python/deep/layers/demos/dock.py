def step(z):
    return 1 if z > 0 else 0


for a in [0, 1]:
    for b in [0, 1]:
        any_on = step(a + b - 0.5)
        both_on = step(a + b - 1.5)
        alarm = step(any_on - 2 * both_on - 0.5)
        print(a, b, "any", any_on, "both", both_on, "alarm", alarm)
