days = [
    (1, 1.0, 4.0),
    (2, 2.0, 7.5),
    (3, 1.5, 8.5),
    (4, 3.0, 12.0),
    (5, 2.5, 13.0),
    (6, 1.0, 14.0),
    (2, 3.0, 8.0),
    (3, 2.0, 9.5),
]


def loss_of(w_customers, w_temp, bias):
    total = 0
    for customers, temp, boxes in days:
        miss = w_customers * customers + w_temp * temp + bias - boxes
        total += miss * miss
    return total / len(days)


def batch_step(w_customers, w_temp, bias, batch, rate):
    slope_c = 0
    slope_t = 0
    slope_b = 0
    for customers, temp, boxes in batch:
        miss = w_customers * customers + w_temp * temp + bias - boxes
        slope_c += 2 * miss * customers / len(batch)
        slope_t += 2 * miss * temp / len(batch)
        slope_b += 2 * miss / len(batch)
    return w_customers - rate * slope_c, w_temp - rate * slope_t, bias - rate * slope_b


size = 4
epochs = 10
rate = 0.02
w_customers = 0
w_temp = 0
bias = 0
for epoch in range(1, epochs + 1):
    for start in range(0, len(days), size):
        batch = days[start:start + size]
        w_customers, w_temp, bias = batch_step(w_customers, w_temp, bias, batch, rate)
    print(f"epoch {epoch:2d}: loss {loss_of(w_customers, w_temp, bias):.3f}")

new_day = (4, 2.0)
p = w_customers * new_day[0] + w_temp * new_day[1] + bias
print(f"A new day with {new_day[0] * 100} customers and {new_day[1] * 10} degrees: {p:.1f} boxes")
