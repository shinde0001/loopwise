import math

rides = 4
complaints = 2
weight_rides = -0.11
weight_complaints = 0.92
bias = -0.61

score = weight_rides * rides + weight_complaints * complaints + bias
p = 1 / (1 + math.exp(-score))
answer = 1 if p >= 0.5 else 0
print("score:", round(score, 2))
print("p:", round(p, 2))
print("answer:", answer)
