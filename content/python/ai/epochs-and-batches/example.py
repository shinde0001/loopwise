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


w_customers = 0
w_temp = 0
bias = 0
print(f"epoch  0: loss {loss_of(w_customers, w_temp, bias):.3f}")
for epoch in range(1, 11):
    for start in range(0, len(days), 4):
        batch = days[start:start + 4]
        w_customers, w_temp, bias = batch_step(w_customers, w_temp, bias, batch, 0.02)
    print(f"epoch {epoch:2d}: loss {loss_of(w_customers, w_temp, bias):.3f}")
print(f"customers {w_customers:.2f}, temperature {w_temp:.2f}, bias {bias:.2f}")
