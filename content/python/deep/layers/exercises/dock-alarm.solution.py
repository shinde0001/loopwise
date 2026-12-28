a = int(input())
b = int(input())


def step(z):
    return 1 if z > 0 else 0


any_on = step(a + b - 0.5)
both_on = step(a + b - 1.5)
alarm = step(any_on - 2 * both_on - 0.5)
print(f"any {any_on}, both {both_on}, alarm {alarm}")
