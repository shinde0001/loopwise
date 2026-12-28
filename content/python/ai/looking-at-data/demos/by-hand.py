temperature = [6, 3, 5, 8]
trips = [94, 86, 92, 103]

mean_t = sum(temperature) / len(temperature)
mean_n = sum(trips) / len(trips)
print(mean_t, mean_n)

together = 0
spread_t = 0
spread_n = 0
for t, n in zip(temperature, trips):
    together += (t - mean_t) * (n - mean_n)
    spread_t += (t - mean_t) ** 2
    spread_n += (n - mean_n) ** 2
print(together, spread_t, spread_n)
print(round(together / (spread_t * spread_n) ** 0.5, 3))
