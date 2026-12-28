slope = 1.0
for layer in range(1, 6):
    slope *= 0.25
    print(f"after {layer} sigmoid layers, at most {slope:.6f}")
