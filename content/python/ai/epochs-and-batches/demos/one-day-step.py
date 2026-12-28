customers = 1
temp = 1.0
boxes = 4.0
w_customers = 0
w_temp = 0
bias = 0
miss = w_customers * customers + w_temp * temp + bias - boxes
print("miss:", miss)
slope_c = 2 * miss * customers
slope_t = 2 * miss * temp
slope_b = 2 * miss
print("slopes:", slope_c, slope_t, slope_b)
w_customers -= 0.02 * slope_c
w_temp -= 0.02 * slope_t
bias -= 0.02 * slope_b
print(f"new knobs: {w_customers:.2f} {w_temp:.2f} {bias:.2f}")
