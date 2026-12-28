import numpy as np
from sklearn.linear_model import LinearRegression

x = np.array([float(part) for part in input().split()]).reshape(-1, 1)
y = np.array([float(part) for part in input().split()])
# Fit a line, then print: Weight 2.00, bias 1.00
# and on a second line: Score 1.00 (two decimals)
