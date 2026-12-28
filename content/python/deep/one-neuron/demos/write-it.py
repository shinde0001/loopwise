import math

weight_customers = 1
weight_holiday = 2
bias = -3.5

for holiday in [0, 1]:
    row = ""
    for customers in [0, 1, 2, 3, 4, 5, 6]:
        z = weight_customers * customers + weight_holiday * holiday + bias
        p = 1 / (1 + math.exp(-z))
        row += " *" if p > 0.5 else " ."
    print(f"holiday {holiday}:{row}")
