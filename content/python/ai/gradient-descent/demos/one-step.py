weight = 0
bias = 0
weight_slope = -35
bias_slope = -12
rate = 0.05
weight = weight - rate * weight_slope
bias = bias - rate * bias_slope
print(f"weight {weight:.2f}, bias {bias:.2f}")
